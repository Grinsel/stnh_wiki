# Talks Successful

- **Type:** Event
- **ID:** `STH_federation_flavour.129`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.129](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.129)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Talks Successful (text key `STH_federation_flavour.129.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_federationEarth` ([image](https://www.stnewhorizons.org/pictures/federationEarth.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Thanks to the efforts of \[diplomacy_leader.GetName\] our talks have been successful and harmony has again been restored to the member worlds of \[Root.GetName\] and a trust that the diplomatic service knows what is is doing.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"diplomacy_leader"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **The leader:**
  - +100 Add Experience
  - **If the following is true:**
    - **Not:** Has trait **Fleet Logistician**
  - **Then do:**
    - **Randomly choose one of:**
      - **70:**
      - **30:**
        - Gain trait: **Fleet Logistician**
      - **10:**
        - Gain trait: **Diplomatic**
- **The owner:**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
    - Set Situation Locked: **no**
    - +100 Add Situation Progress

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
