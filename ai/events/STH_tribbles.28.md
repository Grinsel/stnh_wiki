# Death by Tribble

- **Type:** Event
- **ID:** `STH_tribbles.28`
- **Listed in:** [Events > STH_tribbles](https://www.stnewhorizons.org/ai/events/groups/sth-tribbles.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.28](https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.28)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tribbles` (faction: generic, category: anomaly, 17 events)
- **Title:** Death by Tribble (text key `STH_tribbles.28.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_leaderDeathKlingon` ([image](https://www.stnewhorizons.org/pictures/leaderDeathKlingon.webp))
- **Source file:** `STH_anomaly_TroubleWithTribbles.txt`

## Description

The sudden death of \[kdf_klingon_tribble_leader2.GetName\] has shocked many in the hall of warriors. Many whisper behind closed doors that they were plagued by the sound of an unseen tribble adversary for many years. It is unknown whether the constaint noise drove them to their death or whether something more nefarious occured & that tribble stalker took a deadly form of revenge.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Has trait **The Evil Tribble**
  - Remember this as target *"kdf_klingon_tribble_leader2"*

## Options (1)

1. Open the gates of Sto-vo-kor.

## Option 1 of 1: Open the gates of Sto-vo-kor.

Button text key: `STH_tribbles.28.a`

### Effects

- **Target "kdf klingon tribble leader2":**
  - **Kill leader:**
    - Show Notification: **yes**

## Triggered By (1)

Events that fire this event:

- [The Klingon and the Tribble](https://www.stnewhorizons.org/ai/events/STH_tribbles.27.md) (`STH_tribbles.27`) - via option 1 "The dishonour."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Tribbles loose on \[kdf_tribble_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_tribbles.26.md) (`STH_tribbles.26`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Tribbles loose on \[kdf_tribble_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_tribbles.26.md) (`STH_tribbles.26`)
- depth 1: [The Klingon and the Tribble](https://www.stnewhorizons.org/ai/events/STH_tribbles.27.md) (`STH_tribbles.27`)
- depth 2: [Death by Tribble](https://www.stnewhorizons.org/ai/events/STH_tribbles.28.md) (`STH_tribbles.28`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
