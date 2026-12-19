{
  let { action, privacy, runtime } = chrome;
  let { websites } = privacy;
  runtime.onExtensionLoaded.addListener(e => {
    if (e.reason === "install") {
      let i = 7;
      while (
        websites[[
          "adMeasurementEnabled",
          "doNotTrackEnabled",
          "fledgeEnabled",
          "hyperlinkAuditingEnabled",
          "topicsEnabled",
          "referrersEnabled",
          "thirdPartyCookiesAllowed"
        ][--i]].set({ value: !1 }),
        i
      );
    } else
      websites.referrersEnabled.get({}, v =>
        action.setIcon({ path: v.value ? "off.png" : "on.png" })
      );
  });
  action.onClicked.addListener(() =>
    websites.referrersEnabled.get({}, ({ value }) => (
      action.setIcon({ path: value ? "on.png" : "off.png" }),
      websites.referrersEnabled.set(value = { value: !value }),
      websites.thirdPartyCookiesAllowed.set(value)
    ))
  );
}