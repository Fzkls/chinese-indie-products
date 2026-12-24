# 2026-12-24 source coverage and taxonomy review

- Upstream renamed the archive to Earlier Projects. Fetch the replacement as a required source; do not reuse stale data on CI.
- Reconcile stable identity before computing weekly changes; four explicitly reviewed URL changes are captured by product-identity-aliases.json.
- Original reviewed overrides are retained; automatic refresh reports stale IDs without pruning. Gross removal validation catches apparent disappearance masked by new records.
- The following 197 classifications are assistant-reviewed by product name and upstream description using existing primary categories, not tests of the actual products. Ambiguous entries remain Other. Existing reviewed classifications are unchanged.

| Product ID | Product | Primary category |
|---|---|---|
| 7dc09de90cd690 | [号码通查](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L104) | infrastructure-security |
| a8b79f3b555b1c | [帮个忙](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L126) | utilities |
| fb7d70569cfb8a | [扫描归档](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L343) | utilities |
| ef219a657e0573 | [AI987 照尺](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L279) | utilities |
| 944ff78cd6b3b9 | [轻机 PhoneTidy](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L430) | utilities |
| 7a6d6927d7e6ae | [BreezyWheel](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L558) | utilities |
| 2a92e2b1da9b70 | [KeyboardTest.dev](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L725) | utilities |
| 3177ab468ce68f | [AutoTyper](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L799) | utilities |
| 5b9e61e480d5ad | [改版清单核对](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1132) | utilities |
| 42eaaa91684147 | [眠迹 NightLedger](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1141) | utilities |
| 98cff605383bf9 | [Klakk](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1218) | utilities |
| 8401c11989c98a | [arc-next](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1391) | utilities |
| 3c62dc9f9347fa | [ALink Pro](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1513) | utilities |
| 472f944440ad45 | [Leise](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1503) | utilities |
| 5f5024b239ba3d | [口袋遥控器（iPocketRemote）](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1598) | utilities |
| 9a6881fc772391 | [Photo Timestamp](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1608) | utilities |
| 6e35cf19503c0c | [Leafable](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1928) | utilities |
| a59ffa031af1b2 | [Lightable](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1927) | utilities |
| 332eb31a1161cb | [農民曆](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2032) | utilities |
| 863c06bb7c2069 | [EmailCheck](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2140) | utilities |
| b9730ec449be11 | [Clasp Focus](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2339) | utilities |
| 05f58e84b5b320 | [Dayfly Mail](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2362) | utilities |
| 9715ba38ce99d7 | [DisplayPilot](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2843) | utilities |
| 44869aa90386aa | [MacGrid](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2910) | utilities |
| 2c086bffdc57a0 | [抛硬币](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L3315) | utilities |
| a684b5e63d1507 | [circle net](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4023) | utilities |
| 48d7a693d87179 | [ImageToAny](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4050) | utilities |
| aa8d7b30163cbb | [SlideBrowser](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4199) | utilities |
| a1765ba9cba1ce | [mouse-click](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4227) | utilities |
| d1976a9bca8112 | [Swads](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4245) | utilities |
| 5751b6be030cd1 | [NFC PLinkD (中文名：电纸链接)](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4252) | utilities |
| 80375d7cf5b9d1 | [jarkViewer](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4534) | utilities |
| 51e0725748241c | [iFinder](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4592) | utilities |
| b09ff3f0010581 | [高亮“广告”](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4653) | utilities |
| 139f9e365ee7cb | [海德时钟](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4737) | utilities |
| 8605308125b610 | [配图扫描 App](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4823) | utilities |
| 95bb499dacadc9 | [GPS测速仪 - 速度表](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4861) | utilities |
| 7b0cb420ceaacc | [Partial Quote Approval](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L56) | business-marketing |
| 43fe9638f8976d | [一码成名](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L517) | business-marketing |
| ab3369e1a643d3 | [Dotslug](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L772) | business-marketing |
| d5af14d8c41605 | [HIITUN Matrix 盒豚矩阵](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L795) | business-marketing |
| 3117adfa919476 | [接单需求清单](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L924) | business-marketing |
| 6103b6856f89a8 | [TruckLeadDB](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L916) | business-marketing |
| c32f1e4d1fbe89 | [Yesaas](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1118) | business-marketing |
| b41a4de0068a24 | [年迹 YearBento](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1406) | business-marketing |
| 549b4a3934c8c2 | [造梦橱窗](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2093) | business-marketing |
| 87a1f2b08e808a | [NeewP](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2163) | business-marketing |
| 373921122d435a | [EarlyLore](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2184) | business-marketing |
| 1a119ef0c3e75a | [出海找需求](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2231) | business-marketing |
| b8489a6dbb030e | [失业了咋办](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2661) | business-marketing |
| 0dfe22175b015b | [猫步简历](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4344) | business-marketing |
| c765dba0b738fd | [小报童排行榜](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4348) | business-marketing |
| 33a0c3bbf41e05 | [BestAffiliate](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4468) | business-marketing |
| 022eb429a03b84 | [Q4 纯弯曲实验台](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L160) | education |
| dd0a2844043cac | [温故闪卡](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L323) | education |
| 7188b603545b13 | [RadicStep](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L297) | education |
| 26f033efde70ae | [Keybr 单词打字练习](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L544) | education |
| 6c98fc6867f5f9 | [WordTap](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L590) | education |
| bb283a2ba3880f | [微境沙盘](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1867) | education |
| 6678c1f657f99a | [gessov](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2082) | education |
| 5ad3c9b5050c28 | [KinetMemory](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2336) | education |
| 8dfa3f462d6a43 | [KinetStudy](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2337) | education |
| 386669907711d4 | [Nihongo to Japan](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2384) | education |
| 93e64c89291d5b | [Space Simulator Online](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2561) | education |
| 459ed30f012460 | [拉普拉斯的迷你世界](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2821) | education |
| 6f16269b030e49 | [像话口语](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2960) | education |
| dfdfffa76cc4fd | [Free Bubble Letters](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L3295) | education |
| 0982362b8fd13b | [Name Tracing](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L3293) | education |
| c2293bfde7d737 | [Staying](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4338) | education |
| 6a95fa94abe652 | [Hurricane Simulator](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4569) | education |
| e5c966cdfd600c | [悦听朗读](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L199) | content-knowledge |
| 5c856c231b6d23 | [xu219.cn](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L259) | content-knowledge |
| 43824160fb1f69 | [观象](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1874) | content-knowledge |
| 048ab71b69f440 | [DuoFolio](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2348) | content-knowledge |
| 25b0732ab1e0a4 | [TrustBible Bible Word Counter](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2389) | content-knowledge |
| feaad606b5dbaf | [JoJo Characters](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2481) | content-knowledge |
| ffd76b571df37c | [WikiTok](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4285) | content-knowledge |
| a6c807962b00ba | [Readest](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4434) | content-knowledge |
| c33391f8eb66fc | [下一本读什么](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4797) | content-knowledge |
| 94d6555d12f7a8 | [知我测评](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L210) | lifestyle-health |
| 1ec71f7a461787 | [PSL Score Test](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L511) | lifestyle-health |
| b5a0d5855a3d70 | [慢识](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L704) | lifestyle-health |
| 000f890c9a02f5 | [她形 FORMA](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L731) | lifestyle-health |
| 70ff82e4bd0e75 | [Weekend 周末](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L710) | lifestyle-health |
| f2e066f16a6197 | [小暖窩 Nestmates](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L766) | lifestyle-health |
| e8eb348f776b32 | [进京通](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L925) | lifestyle-health |
| 483a55d37850d9 | [坐一会儿](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L938) | lifestyle-health |
| 089019ec0f0c24 | [The Colour Edit](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1033) | lifestyle-health |
| 226076ccc68878 | [7 Sins & Virtues](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1093) | lifestyle-health |
| a64c73e945ee7d | [SinMirror](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1444) | lifestyle-health |
| 4ca5c42d9d3290 | [TarotPause](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1431) | lifestyle-health |
| 9e615495e9622c | [命书](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1483) | lifestyle-health |
| 6481c60f8729cc | [内在星球](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1492) | lifestyle-health |
| b1b2050abf9e14 | [熊炼训练记录](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1741) | lifestyle-health |
| f05ebcd69be4c9 | [Bazi Diff](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1958) | lifestyle-health |
| b3596f19756007 | [Face Rate](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1978) | lifestyle-health |
| 91e4188b59099c | [漫迹](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2008) | lifestyle-health |
| 34aa34e529d5a8 | [灵犀 Lyncis](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2026) | lifestyle-health |
| 5c9cc3b4248dbf | [费马测试（FermatMind）](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2106) | lifestyle-health |
| d0639ac9bc6b17 | [KinetMorning](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2338) | lifestyle-health |
| 553d8c510995f3 | [饮品咖啡因速查](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2376) | lifestyle-health |
| 3a62b5511f208c | [知周 ZhiZhou](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2469) | lifestyle-health |
| 6a16e8e584d701 | [Attractiveness Test](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L3180) | lifestyle-health |
| cc095e6ea51a8f | [今日宜](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L3196) | lifestyle-health |
| a5f0977ab0e5af | [What Makes You Fall](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L3257) | lifestyle-health |
| 69308ab2db0cc7 | [大字白板](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L513) | lifestyle-health |
| a4620f8d6fced4 | [八爪鱼收纳](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4390) | lifestyle-health |
| 2ccd180ffae249 | [CosmeticCheck](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4857) | lifestyle-health |
| 26719e917625d0 | [LayerApart](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L220) | design-creative |
| 38cc8b3305071f | [全景丈量](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L342) | design-creative |
| 68a86d1fd5204d | [图注](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L344) | design-creative |
| 38be0ab8301dda | [MiniMax3](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L318) | design-creative |
| a81df578997cc5 | [CineShot Studio](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L394) | design-creative |
| 611bacbb03e1d6 | [SoundStickerHub](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L701) | design-creative |
| 0e5a6ced983a70 | [Santagiftai](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L863) | design-creative |
| 42d4529bac2893 | [Print Crop Proof](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L895) | design-creative |
| f7963dcc4f8756 | [LyricCut](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1047) | design-creative |
| 5a83ad9f516a69 | [MoveMyPhoto](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1567) | design-creative |
| a7a68eb0c5cb13 | [The Tattoo Generator](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1581) | design-creative |
| acf862492d5932 | [ASCII Camera](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1651) | design-creative |
| 15c7cbd2a040ec | [TransparentGIFMaker](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1823) | design-creative |
| 8e98393605701a | [LayerSeparator](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2005) | design-creative |
| e67bb9df92fe67 | [PaperStage](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2143) | design-creative |
| 59d4c58cd61919 | [SnapDuo](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2142) | design-creative |
| 655e676cba92aa | [绘页](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2351) | design-creative |
| 32ec6c4beafd01 | [Hookai](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2318) | design-creative |
| e32764d3b3f033 | [Anatomy Skill](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2849) | design-creative |
| 2ca6314060eefb | [Ghost Filter Prank](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2851) | design-creative |
| 0bd44c66d57ac9 | [RapVideoGenerator](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2944) | design-creative |
| 7fa6fd8578d608 | [Vidlark](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2940) | design-creative |
| f395d12e86fdf7 | [Gas Station Dance](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L3175) | design-creative |
| 392e6bb6ac7572 | [HallowPaws](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L3169) | design-creative |
| 9661c2eaff3288 | [Photo Tea](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L3311) | design-creative |
| 815f06967acb15 | [Mii Maker](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L3829) | design-creative |
| f8291824b75c42 | [bratgenerator](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L3882) | design-creative |
| 2a2bf8e7191a0c | [PapyrusFont.com](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L3949) | design-creative |
| f2845a3ff52609 | [ImageToBlackAndWhite](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4038) | design-creative |
| 96596ff83a6fcc | [动猫相机](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4071) | design-creative |
| f4635b609d172f | [PNG贴纸切割器](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4099) | design-creative |
| 6806cc92542ec7 | [Ghibli Meme Generator](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4103) | design-creative |
| d89f78816ef3e6 | [Simpedit](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4151) | design-creative |
| 83c4f9ea4d4deb | [JetBrains Maple Mono](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4216) | design-creative |
| 4bec0b83d6ca56 | [Midjourney Sref code 收集](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4242) | design-creative |
| 9f0408445b378c | [Image Describer](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4341) | design-creative |
| 10abcf0b518ff6 | [去水印去多多](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4369) | design-creative |
| 7f28c76b077959 | [像素画家](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4458) | design-creative |
| b1ddde276981f3 | [图片分割器](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4597) | design-creative |
| 33f937f824e947 | [Favicon.im](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4865) | design-creative |
| e9558ab07288d6 | [Deputy GOAT](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L291) | media-entertainment |
| eeb9f9feafd556 | [Goatdor](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L292) | media-entertainment |
| e2613401e846c6 | [vaw.app](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L400) | media-entertainment |
| a63ff8b012d735 | [vivyTV](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L821) | media-entertainment |
| b0a93e85f97848 | [ziwei.pub](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1352) | media-entertainment |
| 02b8a721fe4f90 | [StagePeek](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1681) | lifestyle-health |
| 3cab353ba7bc34 | [Inboxly](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1811) | ai-productivity |
| 7032fa4016e72a | [红果桌面端](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1877) | media-entertainment |
| ab4ae38d5f9964 | [DriftDesk](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2332) | media-entertainment |
| 33fdbe8a5b6c50 | [KinetRain](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2343) | media-entertainment |
| c4419c92baa6f2 | [South Park Test](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L3179) | media-entertainment |
| 69d2abc31ff294 | [MidiTake](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L3281) | media-entertainment |
| 7b2532c959312a | [Veo3 video](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L3816) | media-entertainment |
| 625955be3b3948 | [Dynamic-photo-video-display-wall](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4228) | media-entertainment |
| 6cff235795f0c6 | [Abgerny](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4600) | media-entertainment |
| bb511d93f58d7e | [ExtCrate](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L336) | infrastructure-security |
| 22819dfb46cae9 | [VPS 站](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1159) | infrastructure-security |
| 9b721d9c3e8b4a | [ProxyPin](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4006) | infrastructure-security |
| 005fc991649268 | [帽子云](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4413) | infrastructure-security |
| 355cdda16ca8d9 | [FtpServer](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4535) | infrastructure-security |
| 18d65433987956 | [IP.IM](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4657) | infrastructure-security |
| cf81dd1ce02681 | [IP.network](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4845) | infrastructure-security |
| c23491b211e7fd | [Query.Domains](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4864) | infrastructure-security |
| 9da69803007c4b | [Waveform Viewer](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L407) | data-analytics |
| 87325d5ce1008b | [微信指数研究工作室](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L923) | data-analytics |
| d6ce15942b593b | [BotsTest](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1369) | content-knowledge |
| 39b15abba31b0c | [生命之祭 · 地缘风险沙盘](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L3191) | data-analytics |
| 9d412ff5cd3a75 | [移民数据](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L3268) | data-analytics |
| 6317c6d2cdedd9 | [Skyrocket](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L508) | finance |
| 8d9a52fdc57163 | [StmtPilot](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1843) | finance |
| e5fd60b03639f6 | [TradeSniper](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2714) | finance |
| f711afb8a7effd | [摊账](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L3172) | finance |
| 060cfe2c0bc647 | [好券](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L928) | ecommerce |
| d96d070562a2ee | [AMAN 灌装包装机](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2118) | ecommerce |
| 7ba748e0fe4920 | [Common Room 預約平台](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1468) | lifestyle-health |
| c178e878efab9d | [Digital Love Letters](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2129) | social-community |
| 007ecf4b7fd5ed | [OurYearbook](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L2217) | social-community |
| 0c4286973a2383 | [生日夜班车](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L502) | design-creative |
| 21209f6a2a244d | [转山共行](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1745) | games |
| e7f21e23c8695a | [石头剪刀布](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L3316) | games |
| 57d4fc1ef9536c | [Site Templates Hub](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1839) | design-creative |
| b1f2fcf2844ab9 | [App 上架字数统计](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1988) | developer-tools |
| d7b7567e64868b | [Mistral Large 4](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L3117) | developer-tools |
| 851825f5f2c046 | [主打“高颜值”、“说人话”的开源许可证选择器](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4665) | developer-tools |
| 19d63a910ec58e | [小篆传包](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4876) | developer-tools |
| 02af29be212d8a | [Paper2PPTX](https://github.com/1c7/chinese-independent-developer/blob/master/README.md#L1559) | ai-productivity |
| c268642f0b52ea | [Ask Me Anything](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L3822) | ai-productivity |
| 6f1fae74e95fed | [Character Headcanon Generator](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4016) | ai-productivity |
| a4828a9d5dc664 | [桌面世界](https://github.com/1c7/chinese-independent-developer/blob/master/.github/pages/README-Earlier-Projects.md#L4445) | ai-productivity |
