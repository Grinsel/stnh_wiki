# Successful Negotiations

- **Type:** Event
- **ID:** `STH_federation_flavour.10`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.10](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.10)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Successful Negotiations (text key `STH_federation_flavour.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_federationFlag` ([image](https://www.stnewhorizons.org/pictures/federationFlag.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

\[diplomacy_leader.GetName\]'s efforts on \[From.GetName\] have been successful and the previous objections to the ongoing integration of the Ferengi have been dropped. The strength and unity of the Federation continues to grow.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"diplomacy_leader"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_federation_flavour.10.a`

### Effects

- **The leader:**
  - +150 Add Experience
  - **If the following is true:**
    - **None of these:**
      - Has trait **Diplomatic**
      - Has trait **Experienced Diplomat**
      - Has trait **Master Diplomat**
      - Has trait **Diplomat**
      - Has trait **Diplomat II**
      - Has trait **Diplomat III**
  - **Then do:**
    - **Randomly choose one of:**
      - **70:**
      - **30:**
        - Gain trait: **Diplomatic**
- **The owner:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
    - +50 Add Situation Progress
  - Apply modifier **"Good spirit across the UFP Member Worlds"** for 360 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
