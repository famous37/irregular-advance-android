package com.famous37.irregularverbs.plusy;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.view.View;
import android.webkit.*;
import android.widget.FrameLayout;
import java.util.Locale;
import org.json.JSONObject;

public class MainActivity extends Activity {
    private WebView web;
    private TextToSpeech tts;
    private volatile boolean ready;
    private boolean destroyed;
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(android.graphics.Color.TRANSPARENT);
        getWindow().setNavigationBarColor(android.graphics.Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= 28) getWindow().setNavigationBarDividerColor(android.graphics.Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= 29) {
            getWindow().setNavigationBarContrastEnforced(false);
            getWindow().setStatusBarContrastEnforced(false);
        }
        getWindow().getDecorView().setBackgroundColor(0xff101d16);
        web = new WebView(this);
        web.setBackgroundColor(0xff101d16);
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xff101d16);
        root.addView(web, new FrameLayout.LayoutParams(-1,-1));
        if (Build.VERSION.SDK_INT >= 35) {
            root.setOnApplyWindowInsetsListener((v, insets) -> {
                android.graphics.Insets i = insets.getInsets(android.view.WindowInsets.Type.systemBars() | android.view.WindowInsets.Type.displayCutout() | android.view.WindowInsets.Type.ime());
                v.setPadding(i.left,i.top,i.right,i.bottom); return insets;
            });
        } else root.setFitsSystemWindows(true);
        setContentView(root);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true); s.setAllowContentAccess(false);
        s.setAllowFileAccessFromFileURLs(false); s.setAllowUniversalAccessFromFileURLs(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setBlockNetworkLoads(true);
        web.setWebViewClient(new WebViewClient() {
            @Override public void onPageFinished(WebView w,String url) {
                super.onPageFinished(w,url);
                if(BuildConfig.DEBUG && "file:///android_asset/index.html".equals(url)) {
                    w.evaluateJavascript("Boolean(document.querySelector('.page h1') && document.querySelectorAll('.bottomnav button').length === 4)", value -> android.util.Log.i("IrregularAdvance","Web UI ready: "+value));
                }
            }
            @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest r) {
                return !"file:///android_asset/index.html".equals(r.getUrl().toString());
            }
        });
        web.addJavascriptInterface(new SpeechBridge(), "NativeSpeech");
        web.addJavascriptInterface(new UpdateBridge(), "NativeUpdates");
        try { tts = new TextToSpeech(this, status -> ready = status == TextToSpeech.SUCCESS); }
        catch (RuntimeException e) { android.util.Log.w("IrregularAdvance","Speech engine unavailable",e); }
        web.loadUrl("file:///android_asset/index.html");
        UpdateJob.schedule(this);
    }
    final class SpeechBridge {
        @JavascriptInterface public boolean speak(String text,String accent,float rate) {
            if (!ready || tts == null || text == null || text.length() > 4000) return false;
            Locale locale = "en-gb".equals(accent) ? Locale.UK : Locale.US;
            if (tts.setLanguage(locale) < 0) return false;
            if (tts.getVoice() != null && tts.getVoice().isNetworkConnectionRequired()) return false;
            tts.setSpeechRate(Math.max(.5f, Math.min(2f,rate)));
            return tts.speak(text,TextToSpeech.QUEUE_FLUSH,null,"irregular") == TextToSpeech.SUCCESS;
        }
        @JavascriptInterface public boolean isSpeaking() { return ready && tts != null && tts.isSpeaking(); }
        @JavascriptInterface public void stopSpeech() { if(tts!=null) tts.stop(); }
    }
    final class UpdateBridge {
        @JavascriptInterface public void check(boolean manual) {
            if(manual && Build.VERSION.SDK_INT>=33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)!=PackageManager.PERMISSION_GRANTED) runOnUiThread(() -> requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS},1));
            new Thread(() -> {
                String result=UpdateJob.check(MainActivity.this,manual);
                runOnUiThread(() -> {if(!destroyed) web.evaluateJavascript("window.receiveUpdate && window.receiveUpdate("+JSONObject.quote(result)+")",null);});
            }).start();
        }
        @JavascriptInterface public void openRelease() { runOnUiThread(() -> {try {startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(UpdateJob.RELEASES)));} catch(Exception ignored) {}}); }
    }
    @Override public void onBackPressed() { web.evaluateJavascript("window.appBack && window.appBack()", result -> { if ("false".equals(result)) finish(); }); }
    @Override protected void onPause() { super.onPause(); if(tts!=null)tts.stop(); if(web!=null) web.evaluateJavascript("window.appStopAudio && window.appStopAudio()",null); }
    @Override protected void onDestroy() {destroyed=true;ready=false;if(tts!=null){tts.stop();tts.shutdown();}if(web!=null){web.removeJavascriptInterface("NativeSpeech");web.removeJavascriptInterface("NativeUpdates");web.destroy();}super.onDestroy();}
}
