package com.famous37.irregularverbs.plusy;

import android.app.*;
import android.app.job.*;
import android.content.*;
import android.net.Uri;
import android.os.Build;
import java.net.*;
import java.io.*;
import java.nio.charset.StandardCharsets;
import org.json.JSONObject;

public class UpdateJob extends JobService {
    static final String REPO="famous37/irregular-advance-android";
    static final String RELEASES="https://github.com/"+REPO+"/releases/latest";
    static final long DAY=24*60*60*1000L;
    static final int ID=19020;
    static void schedule(Context c) {
        try {
            JobScheduler scheduler=c.getSystemService(JobScheduler.class);
            if(scheduler==null) return;
            if(scheduler.getPendingJob(ID)==null) {
                int result=scheduler.schedule(new JobInfo.Builder(ID,new ComponentName(c,UpdateJob.class)).setPeriodic(DAY).setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY).setPersisted(true).build());
                if(result!=JobScheduler.RESULT_SUCCESS) android.util.Log.w("IrregularAdvance","Update scheduling declined");
            }
        } catch(RuntimeException e) {
            android.util.Log.w("IrregularAdvance","Background updates unavailable; manual checks remain available",e);
        }
    }
    static synchronized String check(Context c,boolean manual) {
        android.content.SharedPreferences p=c.getSharedPreferences("updates",0);
        long now=System.currentTimeMillis();
        long last=p.getLong("last",0);
        if(!manual && now>=last && now-last<DAY) {
            String cached=p.getString("result","current");
            if(cached.startsWith("available:")) {String tag=cached.substring(10);if(!tag.equals(p.getString("notified",""))&&notifyUpdate(c,tag))p.edit().putString("notified",tag).apply();}
            return cached;
        }
        HttpURLConnection conn=null;
        try {
            conn=(HttpURLConnection)new URL("https://api.github.com/repos/"+REPO+"/releases/latest").openConnection();
            conn.setConnectTimeout(10000);conn.setReadTimeout(10000);conn.setInstanceFollowRedirects(false);
            conn.setRequestProperty("Accept","application/vnd.github+json");conn.setRequestProperty("User-Agent","Irregular-Advance-Android");
            if(conn.getResponseCode()!=200) return "unavailable";
            ByteArrayOutputStream out=new ByteArrayOutputStream();
            try(InputStream in=conn.getInputStream()){byte[] b=new byte[4096];int n;while((n=in.read(b))!=-1){if(out.size()+n>1024*1024)return "unavailable";out.write(b,0,n);}}
            JSONObject j=new JSONObject(new String(out.toByteArray(),StandardCharsets.UTF_8));
            String tag=j.getString("tag_name");
            String result=VersionCompare.newer(tag,BuildConfig.VERSION_NAME)?"available:"+tag:"current";
            p.edit().putLong("last",now).putString("result",result).apply();
            if(result.startsWith("available:") && !tag.equals(p.getString("notified","")) && notifyUpdate(c,tag))p.edit().putString("notified",tag).apply();
            return result;
        }catch(Exception e){return "unavailable";}finally{if(conn!=null)conn.disconnect();}
    }
    static boolean notifyUpdate(Context c,String tag) {
        NotificationManager m=c.getSystemService(NotificationManager.class);
        if(!m.areNotificationsEnabled())return false;
        if(Build.VERSION.SDK_INT>=26)m.createNotificationChannel(new NotificationChannel("updates","App updates",NotificationManager.IMPORTANCE_DEFAULT));
        Intent i=new Intent(Intent.ACTION_VIEW,Uri.parse(RELEASES));
        PendingIntent pi=PendingIntent.getActivity(c,0,i,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
        Notification.Builder b=Build.VERSION.SDK_INT>=26?new Notification.Builder(c,"updates"):new Notification.Builder(c);
        boolean uk=java.util.Locale.getDefault().getLanguage().equals("uk");
        m.notify(ID,b.setSmallIcon(android.R.drawable.stat_sys_download_done).setContentTitle("Irregular Advance").setContentText((uk?"Доступна нова версія: ":"New version available: ")+tag).setContentIntent(pi).setAutoCancel(true).build());return true;
    }
    private volatile boolean stopped;
    @Override public boolean onStartJob(JobParameters params){stopped=false;new Thread(()->{String r=check(this,false);if(!stopped)jobFinished(params,"unavailable".equals(r));}).start();return true;}
    @Override public boolean onStopJob(JobParameters params){stopped=true;return true;}
}
