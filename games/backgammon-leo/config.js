window.INVITE_CONFIG = {
  // The only place the store links switch on or off: /tavla/, the game page,
  // the games list and play.html all read them. Empty means "coming soon".
  // App Store id 6792295509 is not live yet. Once it is, set iosStoreUrl to
  // "https://apps.apple.com/app/id6792295509".
  iosStoreUrl: "",
  androidStoreUrl:
    "https://play.google.com/store/apps/details?id=com.protoyazilim.back_gammon_leo",
  customScheme: "backgammonleo",
  androidPackage: "com.protoyazilim.back_gammon_leo",
  // Records each visit so the app's first launch after installing can find
  // the invite (supabase/migrations/20261103120000_deferred_invite_clicks.sql).
  // The publishable key is public by design.
  supabaseUrl: "https://dzdhrbtxnihzgsiuukyp.supabase.co",
  supabaseKey: "sb_publishable_71Lv3zE47SUIJHMqBEJvJA_APYznFXJ",
};
