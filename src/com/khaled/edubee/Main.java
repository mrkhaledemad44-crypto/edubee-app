package com.khaled.edubee;
import android.app.Activity;import android.os.Bundle;import android.webkit.*;
public class Main extends Activity{
 WebView w;
 @Override protected void onCreate(Bundle b){super.onCreate(b);
  w=new WebView(this);setContentView(w);
  WebSettings s=w.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);
  s.setMediaPlaybackRequiresUserGesture(false);s.setAllowFileAccess(true);s.setAllowFileAccessFromFileURLs(true);s.setAllowUniversalAccessFromFileURLs(true);
  w.setWebViewClient(new WebViewClient());
  w.loadUrl("file:///android_asset/www/index.html");}
 @Override public void onBackPressed(){w.evaluateJavascript("home()",null);}
 @Override protected void onPause(){super.onPause();w.onPause();}
 @Override protected void onResume(){super.onResume();w.onResume();}
}
