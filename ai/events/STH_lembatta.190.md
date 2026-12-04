# The Quarantine Ledger

- **Type:** Event
- **ID:** `STH_lembatta.190`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.190](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.190)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Quarantine Ledger (text key `STH_lembatta.190.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

The Citadel's outer systems yield a ledger of every quarantine decision made by the Acheron survivors. It is an uncomfortable record of triage, sacrifice, and careful restraint. Its knowledge may advance our biological sciences, or the document itself may be safeguarded as an irreplaceable relic.

## Options (2)

1. Study the containment protocols.
2. Preserve the original quarantine ledger.

## Option 1 of 2: Study the containment protocols.

Button text key: `STH_lembatta.190.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Society Research
  - Set country flag *"lembatta_quarantine_ledger_studied"*

### Flags set

`lembatta_quarantine_ledger_studied`

## Option 2 of 2: Preserve the original quarantine ledger.

Button text key: `STH_lembatta.190.b`

### Effects

- **The owner:**
  - Medium Artifacts Reward: **yes**
  - Set country flag *"lembatta_quarantine_ledger_preserved"*

### Flags set

`lembatta_quarantine_ledger_preserved`

## Flags set by this event

`lembatta_quarantine_ledger_preserved`, `lembatta_quarantine_ledger_studied`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
