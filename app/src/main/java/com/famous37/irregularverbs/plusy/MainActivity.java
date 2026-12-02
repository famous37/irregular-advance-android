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
    private volatile String insetJson="{\"top\":0,\"right\":0,\"bottom\":0,\"left\":0,\"ime\":0}";
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        android.view.Window window=getWindow();
        window.setStatusBarColor(android.graphics.Color.TRANSPARENT);
        window.setNavigationBarColor(android.graphics.Color.TRANSPARENT);
        if(Build.VERSION.SDK_INT>=28) window.setNavigationBarDividerColor(android.graphics.Color.TRANSPARENT);
        if(Build.VERSION.SDK_INT>=29){
            window.setStatusBarContrastEnforced(false);
            window.setNavigationBarContrastEnforced(false);
        }
        // Create the decor before configuring edge-to-edge; PhoneWindow's controller
        // must never be requested while its decor is still null.
        View decor=window.getDecorView();
        decor.setBackgroundColor(0xff101d16);
        if(Build.VERSION.SDK_INT>=30){
            window.setDecorFitsSystemWindows(false);
        }else{
            decor.setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE |
                View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
        web=new WebView(this);
        web.setBackgroundColor(0xff101d16);
        FrameLayout root=new FrameLayout(this);
        root.setBackgroundColor(0xff101d16);
        root.addView(web,new FrameLayout.LayoutParams(-1,-1));
        root.setOnApplyWindowInsetsListener((v,insets)->{
            int top,right,bottom,left,ime;
            if(Build.VERSION.SDK_INT>=30){
                android.graphics.Insets safe=insets.getInsets(android.view.WindowInsets.Type.systemBars() |
                    android.view.WindowInsets.Type.displayCutout());
                top=safe.top;right=safe.right;bottom=safe.bottom;left=safe.left;
                ime=insets.getInsets(android.view.WindowInsets.Type.ime()).bottom;
            }else{
                top=insets.getStableInsetTop();right=insets.getStableInsetRight();
                bottom=insets.getStableInsetBottom();left=insets.getStableInsetLeft();
                ime=insets.getSystemWindowInsetBottom();
                if(Build.VERSION.SDK_INT>=28 && insets.getDisplayCutout()!=null){
                    android.view.DisplayCutout cutout=insets.getDisplayCutout();
                    top=Math.max(top,cutout.getSafeInsetTop());right=Math.max(right,cutout.getSafeInsetRight());
                    bottom=Math.max(bottom,cutout.getSafeInsetBottom());left=Math.max(left,cutout.getSafeInsetLeft());
                }
            }
            float density=getResources().getDisplayMetrics().density;
            // The full-screen WebView has no native padding; only its interactive content is inset.
            insetJson="{\"top\":"+top/density+",\"right\":"+right/density+",\"bottom\":"+bottom/density+
                ",\"left\":"+left/density+",\"ime\":"+ime/density+"}";
            pushInsets();
            return Build.VERSION.SDK_INT>=30?android.view.WindowInsets.CONSUMED:insets.consumeSystemWindowInsets();
        });
        setContentView(root);
        root.post(()->{
            if(destroyed)return;
            if(Build.VERSION.SDK_INT>=30){
                android.view.WindowInsetsController controller=root.getWindowInsetsController();
                if(controller!=null) controller.setSystemBarsAppearance(0,
                    android.view.WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS |
                    android.view.WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS);
            }
            root.requestApplyInsets();
        });
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true); s.setAllowContentAccess(false);
        s.setAllowFileAccessFromFileURLs(false); s.setAllowUniversalAccessFromFileURLs(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setBlockNetworkLoads(true);
        web.setWebViewClient(new WebViewClient() {
            @Override public void onPageFinished(WebView w,String url) {
                super.onPageFinished(w,url);
                pushInsets();
                if(BuildConfig.DEBUG && "file:///android_asset/index.html".equals(url)) {
                    w.postDelayed(()->{
                        if(destroyed)return;
                        if(Build.VERSION.SDK_INT>=30){
                            android.graphics.Rect bounds=getWindowManager().getCurrentWindowMetrics().getBounds();
                            int[] location=new int[2];w.getLocationOnScreen(location);
                            boolean full=Math.abs(w.getHeight()-bounds.height())<=2 &&
                                Math.abs(w.getWidth()-bounds.width())<=2 &&
                                Math.abs(location[0]-bounds.left)<=2 && Math.abs(location[1]-bounds.top)<=2;
                            android.util.Log.i("IrregularAdvance","Native edge coverage: "+full+" web="+w.getWidth()+"x"+w.getHeight()+" window="+bounds+" insets="+insetJson);
                        }
                        w.evaluateJavascript("Boolean(document.querySelector('.page h1') && document.querySelectorAll('.bottomnav button').length === 4)", value -> android.util.Log.i("IrregularAdvance","Web UI ready: "+value));
                        w.evaluateJavascript("(()=>{const n=document.querySelector('.bottomnav'),t=document.querySelector('.topbar'),b=n?.querySelector('button');if(!n||!t||!b)return false;const r=n.getBoundingClientRect(),q=b.getBoundingClientRect(),s=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--safe-bottom'))||0;return Math.abs(r.bottom-innerHeight)<2&&Math.abs(q.bottom-(innerHeight-s))<2&&[n,t].every(e=>{const c=getComputedStyle(e),a=Number(c.backgroundColor.split(',').pop().replace(')',''));return a>=0.5&&a<0.95&&(a>=0.85||c.backdropFilter.includes('blur(')||(c.webkitBackdropFilter||'').includes('blur('))})&&s>0})()", value->android.util.Log.i("IrregularAdvance","Edge geometry ready: "+value));
                    },1000);
                }
            }
            @Override public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest r) {
                return !"file:///android_asset/index.html".equals(r.getUrl().toString());
            }
        });
        web.addJavascriptInterface(new InsetsBridge(), "NativeInsets");
        web.addJavascriptInterface(new SpeechBridge(), "NativeSpeech");
        web.addJavascriptInterface(new UpdateBridge(), "NativeUpdates");
        try { tts = new TextToSpeech(this, status -> ready = status == TextToSpeech.SUCCESS); }
        catch (RuntimeException e) { android.util.Log.w("IrregularAdvance","Speech engine unavailable",e); }
        web.loadUrl("file:///android_asset/index.html");
        UpdateJob.schedule(this);
    }
    private void pushInsets(){
        if(web==null||destroyed)return;
        web.evaluateJavascript("if(window.setNativeInsets){const i="+insetJson+";window.setNativeInsets(i.top,i.right,i.bottom,i.left,i.ime)}",null);
    }
    final class InsetsBridge {
        @JavascriptInterface public String get(){return insetJson;}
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
    @Override protected void onDestroy() {destroyed=true;ready=false;if(tts!=null){tts.stop();tts.shutdown();}if(web!=null){web.removeJavascriptInterface("NativeInsets");web.removeJavascriptInterface("NativeSpeech");web.removeJavascriptInterface("NativeUpdates");web.destroy();}super.onDestroy();}
}
