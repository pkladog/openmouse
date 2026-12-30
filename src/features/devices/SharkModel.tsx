import * as control from "../../device/controller";
import type { ControlSnapshot } from "../../device/types";
import { t } from "../../i18n/index";
import { OptionMenu } from "../../shared/ui";
import { BRIDGE_RELEASES_URL } from "../bridge/BridgeStatus";

export function SharkModel({ snapshot: s }: { snapshot: ControlSnapshot }) {
  const l = s.preferences.locale;
  const status = s.deviceStatus;
  if (!status?.ui || s.gameProfileDraft || s.previewMode) return null;
  const x3 = status.name === "Attack Shark X3";
  if (!x3 && status.ui.sharedModelFamily !== "attackshark-1d57") return null;
  if (!x3 && !status.name.startsWith("Attack Shark mouse (")) return null;
  const statusOnly = "x3ConfigurationAvailable" in status.ui ? !status.ui.x3ConfigurationAvailable
    : status.ui.settingsReady === false && !status.ui.x11ConfigurationAvailable;
  if (statusOnly) return <a className="om-btn" href={BRIDGE_RELEASES_URL} target="_blank" rel="noreferrer">
    {t(l, "bridge.download")}
  </a>;
  if (x3 && !s.selectedDeviceModel) return null;
  return <section className="om-panel">
    <div className="om-panel-head"><h2>{t(l, "dev.modelCard")}</h2></div>
    <div className="setting-row">
      <div className="setting-label">
        <span className="setting-description">{t(l, "dev.sharkModelNote")}</span>
      </div>
      <div className="setting-control">
        <OptionMenu id="shark-model" ariaLabel={t(l, "dev.modelLabel")}
          disabled={s.settingInProgress || s.pending.busy || s.pending.count > 0}
          options={[{ value: "", label: t(l, "dev.modelAuto") }, { value: "Attack Shark X3", label: "Attack Shark X3" }]}
          value={s.selectedDeviceModel ?? ""} onChange={name => void control.chooseSharkModel(name || null)} />
      </div>
    </div>
  </section>;
}
