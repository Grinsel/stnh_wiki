# Successful Diplomatic Mission

- **Type:** Event
- **ID:** `STH_federation_flavour.112`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.112](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.112)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Successful Diplomatic Mission (text key `STH_federation_flavour.112.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_federationEarth` ([image](https://www.stnewhorizons.org/pictures/federationEarth.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Reports are in from \[diplomacy_leader.GetName\] with word returning that the recent diplomatic conference went well, \[diplomacy_leader.GetName\] was able to demonstrate the finer nuances of \[Root.GetName\], even managing to smooth out many issues within the negotiation process.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"diplomacy_leader"*

## Options (1)

1. An excellent operation.

## Option 1 of 1: An excellent operation.

Button text key: `STH_federation_flavour.109.a`

### Effects

- **The leader:**
  - +150 Add Experience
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
    - +125 Add Situation Progress

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
