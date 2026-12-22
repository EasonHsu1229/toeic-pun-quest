package com.toeicpun.quest;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Context;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.speech.tts.TextToSpeech;
import android.util.Log;
import android.view.View;
import android.view.Window;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.Locale;

public class MainActivity extends Activity implements TextToSpeech.OnInitListener {
    private static final String TAG = "ToeicPunQuest";
    private static final String PREFS_NAME = "toeic_pun_quest_prefs";
    private static final String KEY_STATE = "game_state_json";

    private WebView webView;
    private TextToSpeech tts;
    private volatile boolean ttsReady = false;
    private long lastBackPressMs = 0L;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        try {
            webView = new WebView(this);
            webView.setBackgroundColor(Color.parseColor("#FFFBF2"));
            webView.setOverScrollMode(View.OVER_SCROLL_NEVER);

            WebSettings settings = webView.getSettings();
            settings.setJavaScriptEnabled(true);
            settings.setDomStorageEnabled(true);
            settings.setAllowFileAccess(true);
            try {
                settings.setAllowFileAccessFromFileURLs(true);
            } catch (Throwable ignored) {
            }
            try {
                settings.setMediaPlaybackRequiresUserGesture(false);
            } catch (Throwable ignored) {
            }
            settings.setBuiltInZoomControls(false);
            settings.setDisplayZoomControls(false);
            settings.setSupportZoom(false);
            settings.setUseWideViewPort(true);
            settings.setLoadWithOverviewMode(true);

            webView.setWebChromeClient(new WebChromeClient());
            webView.setWebViewClient(new WebViewClient());
            webView.addJavascriptInterface(new AppBridge(this), "AndroidBridge");

            setContentView(webView);
            webView.loadUrl("file:///android_asset/www/index.html");

            webView.post(new Runnable() {
                @Override
                public void run() {
                    configureSystemBarsSafely();
                    initTtsSafely();
                }
            });
        } catch (Throwable t) {
            Log.e(TAG, "Startup error", t);
            showErrorFallback(t);
        }
    }

    private void initTtsSafely() {
        try {
            tts = new TextToSpeech(getApplicationContext(), this);
        } catch (Throwable t) {
            Log.w(TAG, "TTS unavailable", t);
            tts = null;
            ttsReady = false;
        }
    }

    private void configureSystemBarsSafely() {
        try {
            Window window = getWindow();
            if (window == null) return;
            window.setStatusBarColor(Color.parseColor("#FFFBF2"));
            window.setNavigationBarColor(Color.parseColor("#FFFFFF"));
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                WindowInsetsController controller = window.getInsetsController();
                if (controller != null) {
                    int flags = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
                        | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                    controller.setSystemBarsAppearance(flags, flags);
                }
            } else if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                View decor = window.getDecorView();
                if (decor != null) {
                    int flags = decor.getSystemUiVisibility() | View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                        flags |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                    }
                    decor.setSystemUiVisibility(flags);
                }
            }
        } catch (Throwable t) {
            Log.w(TAG, "configureSystemBarsSafely failed", t);
        }
    }

    private void showErrorFallback(Throwable t) {
        try {
            StringWriter sw = new StringWriter();
            t.printStackTrace(new PrintWriter(sw));
            ScrollView scroll = new ScrollView(this);
            scroll.setBackgroundColor(Color.parseColor("#FFFBF2"));
            TextView tv = new TextView(this);
            tv.setPadding(48, 96, 48, 48);
            tv.setTextColor(Color.parseColor("#2B2118"));
            tv.setTextSize(14f);
            tv.setText("啟動時發生錯誤，請截圖回報：\n\n" + sw.toString());
            scroll.addView(tv);
            setContentView(scroll);
        } catch (Throwable ignored) {
        }
    }

    @Override
    public void onInit(int status) {
        try {
            if (status == TextToSpeech.SUCCESS && tts != null) {
                int res = tts.setLanguage(Locale.US);
                ttsReady = (res != TextToSpeech.LANG_MISSING_DATA && res != TextToSpeech.LANG_NOT_SUPPORTED);
            } else {
                ttsReady = false;
            }
        } catch (Throwable t) {
            Log.w(TAG, "TTS onInit error", t);
            ttsReady = false;
        }
    }

    @Override
    public void onBackPressed() {
        if (webView == null) {
            super.onBackPressed();
            return;
        }
        try {
            webView.evaluateJavascript(
                "(function(){ return window.handleAndroidBack ? window.handleAndroidBack() : false; })()",
                new ValueCallback<String>() {
                    @Override
                    public void onReceiveValue(String value) {
                        if ("true".equals(value)) {
                            return;
                        }
                        long now = System.currentTimeMillis();
                        if (now - lastBackPressMs < 2000L) {
                            finish();
                        } else {
                            lastBackPressMs = now;
                            Toast.makeText(MainActivity.this, "再按一次返回鍵即可離開", Toast.LENGTH_SHORT).show();
                        }
                    }
                }
            );
        } catch (Throwable t) {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        try {
            if (tts != null) {
                tts.stop();
                tts.shutdown();
                tts = null;
            }
        } catch (Throwable ignored) {
        }
        try {
            if (webView != null) {
                webView.destroy();
                webView = null;
            }
        } catch (Throwable ignored) {
        }
        super.onDestroy();
    }

    void speakInternal(final String text, final float rate) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try {
                    if (tts != null && ttsReady) {
                        float safeRate = Math.max(0.5f, Math.min(1.4f, rate));
                        tts.setSpeechRate(safeRate);
                        tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "toeic_word_" + System.currentTimeMillis());
                    }
                } catch (Throwable ignored) {
                }
            }
        });
    }

    void vibrateInternal(final int durationMs) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                try {
                    Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
                    if (v == null || !v.hasVibrator()) return;
                    int safeMs = Math.max(8, Math.min(120, durationMs));
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                        v.vibrate(VibrationEffect.createOneShot(safeMs, VibrationEffect.DEFAULT_AMPLITUDE));
                    } else {
                        v.vibrate(safeMs);
                    }
                } catch (Throwable ignored) {
                }
            }
        });
    }

    public static class AppBridge {
        private final MainActivity activity;

        public AppBridge(MainActivity activity) {
            this.activity = activity;
        }

        @JavascriptInterface
        public void speak(String text, float rate) {
            if (text == null || text.trim().isEmpty()) return;
            activity.speakInternal(text, rate);
        }

        @JavascriptInterface
        public void vibrate(int durationMs) {
            activity.vibrateInternal(durationMs);
        }

        @JavascriptInterface
        public void saveState(String json) {
            if (json == null) return;
            try {
                SharedPreferences prefs = activity.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
                prefs.edit().putString(KEY_STATE, json).apply();
            } catch (Throwable ignored) {
            }
        }

        @JavascriptInterface
        public String loadState() {
            try {
                SharedPreferences prefs = activity.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
                return prefs.getString(KEY_STATE, "");
            } catch (Throwable ignored) {
                return "";
            }
        }
    }
}
