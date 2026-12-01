package com.famous37.irregularverbs.plusy;
final class VersionCompare {
    static boolean newer(String candidate,String installed){
        if(candidate==null||installed==null||!candidate.matches("v?[0-9]{1,8}\\.[0-9]{1,8}\\.[0-9]{1,8}")||!installed.matches("v?[0-9]{1,8}\\.[0-9]{1,8}\\.[0-9]{1,8}"))return false;
        String[] a=candidate.replaceFirst("^v","").split("\\."),b=installed.replaceFirst("^v","").split("\\.");
        for(int i=0;i<3;i++){int x=Integer.parseInt(a[i]),y=Integer.parseInt(b[i]);if(x!=y)return x>y;}
        return false;
    }
}
