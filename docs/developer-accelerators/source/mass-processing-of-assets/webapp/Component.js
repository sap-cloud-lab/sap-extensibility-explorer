sap.ui.define(["sap/ui/core/UIComponent"], function (UIComponent) {
  "use strict";
  return UIComponent.extend("cfa.asset.mass.Component", {
    metadata: { manifest: "json" },
    init: function () {
      UIComponent.prototype.init.apply(this, arguments);
    },
    // the scenario a launchpad tile asked for; null = start screen (Mass Processing of Assets)
    getEntry: function () {
      var map = { change: "CHANGE", create: "CREATE", retire: "RETIRE", revalue: "REVAL" };
      var sp = this.getComponentData && this.getComponentData() && this.getComponentData().startupParameters;
      if (sp && sp.process && sp.process[0]) { return map[String(sp.process[0]).toLowerCase()] || null; }
      var q = /[?&]process=(\w+)/.exec(window.location.search);
      if (q) { return map[q[1].toLowerCase()] || null; }
      var m = /ZCFAAssetMass-(\w+)/.exec(window.location.hash || "");
      return (m && map[m[1]]) || null;
    },
    getProcess: function () {
      var map = { change: "CHANGE", create: "CREATE", retire: "RETIRE", revalue: "REVAL" };
      var hash = (window.location.hash || "");
      var m = /ZCFAAssetMass-(\w+)/.exec(hash);
      var sp = this.getComponentData && this.getComponentData() && this.getComponentData().startupParameters;
      if (sp && sp.process && sp.process[0]) { return map[String(sp.process[0]).toLowerCase()] || String(sp.process[0]).toUpperCase(); }
      var q = /[?&]process=(\w+)/.exec(window.location.search);
      if (q) { return map[q[1].toLowerCase()] || q[1].toUpperCase(); }
      return (m && map[m[1]]) || "CHANGE";
    }
  });
});
