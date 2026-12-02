{
  let { action, privacy, runtime } = chrome;
  let { websites } = privacy;
  let isCalled;
  runtime.onInstalled.addListener(() => {
    let i = 8;
    while (
      websites[[
        "adMeasurementEnabled",
        "doNotTrackEnabled",
        "fledgeEnabled",
        "hyperlinkAuditingEnabled",
        "relatedWebsiteSetsEnabled",
        "topicsEnabled",
        "referrersEnabled",
        "thirdPartyCookiesAllowed"
      ][--i]]?.set({ value: !1 }),
      i
    );
  });
  action.onClicked.addListener(() =>
    websites.referrersEnabled.get({}, ({ value }) => (
      action.setIcon({ path: value ? "on.png" : "off.png" }),
      websites.referrersEnabled.set(value = { value: !value }),
      websites.thirdPartyCookiesAllowed.set(value)
    ))
  );
  runtime.onStartup.addListener(() => (
    isCalled ??= (
      websites.referrersEnabled.get({}, v =>
        action.setIcon({ path: v.value ? "off.png" : "on.png" })
      ),
      0
    )
  ));
  runtime.onStartup.dispatch();
}
