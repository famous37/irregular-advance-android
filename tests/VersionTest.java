package com.famous37.irregularverbs.plusy;
public class VersionTest {
    public static void main(String[] args){
        String[][] yes={{"v2.1.0","2.0.0"},{"2.10.0","2.9.9"},{"3.0.0","2.99.99"},{"2.0.1","2.0.0"}};
        String[][] no={{"2.0.0","2.0.0"},{"1.9.0","2.0.0"},{"v3.0.0-beta.1","2.0.0"},{"x","2.0.0"},{"v999999999999.0.0","2.0.0"},{null,"2.0.0"}};
        for(String[] a:yes)if(!VersionCompare.newer(a[0],a[1]))throw new AssertionError(a[0]);
        for(String[] a:no)if(VersionCompare.newer(a[0],a[1]))throw new AssertionError(a[0]);
        System.out.println("PASS: 10 version comparison cases");
    }
}
