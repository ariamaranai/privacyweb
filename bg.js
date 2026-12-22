{
  let { action, privacy, runtime } = chrome;
  let { websites } = privacy;
  let { referrersEnabled } = websites;
  referrersEnabled.onChange.addListener(v =>
    action.setIcon({ path: v.value ? "off.png" : "on.png" })
  );
  action.onClicked.addListener(() =>
    referrersEnabled.get({}, ({ value }) => (
      referrersEnabled.set(value = { value: !value }),
      websites.thirdPartyCookiesAllowed.set(value)
    ))
  );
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
      referrersEnabled.get({}, v =>
        action.setIcon({ path: v.value ? "off.png" : "on.png" })
      );
  });
}
