# Photonic Freedom

- **Type:** Event
- **ID:** `STH_holo.58`
- **Listed in:** [Events > STH_holo](https://www.stnewhorizons.org/ai/events/groups/sth-holo.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.58](https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.58)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_holo` (faction: generic, category: misc, 19 events)
- **Title:** Photonic Freedom (text key `STH_holo.58.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_holo_events.txt`

## Description

Attention, \[Root.GerRulerTitle\] \[Root.GetRulerName\], I am a representative from the Free Holographic Republic. You have been served notice that the downdrodden and shackled will no longer continue to live such a life. Photonics will no longer be your property and in the name of the Free Holographic Republic we claim our freedom, we only ask you respect that or else!

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - Has ascension perk **Photons be Free**
  - Country flag *"ap_holographical_freedom"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"holo_revolution_owner_country"*
- **Random System Within Border:**
  - **Where:**
    - **Any System Planet:**
      - Is not a colony
  - **Random System Planet:**
    - **Where:**
      - Is not a colony
    - Change Pc: Class Y (Demon)
    - Remember this as target *"holo_world"*
- **If the following is true:**
  - **Not:** Target "holo republic" exists
- **Then do:**
  - **Target "holo world":**
    - Create Holo Country: **yes**
    - Transfer ownership to: Target "holo republic"
    - **The star system:**
      - **Starbase:**
        - Transfer ownership to: Target "holo republic"
    - **Create a new leader:**
      - Class: Commander
      - Name:
      - Species: Event Target:HolographicSpecies
    - **The newly created leader:**
      - Remember this as target *"holo_leader"*
    - **Target "holo republic":**
      - Establish Communications No Message: Root
      - **Copy Techs From:**
        - **Target:** event_target:holo_revolution_owner_country
        - **Except:**
      - **Add Casus Belli:**
        - Type: Cb Civil War Rebel
        - Who: Event Target:Holo Revolution Owner Country
        - `days = 10000`
      - +0.005 Create Fleet From Naval Cap
      - **The newly created fleet:**
        - Set Location: Event Target:Holo Republic.Capital Scope
- **If the following is true:**
  - Target "holo republic" exists
- **Then do:**
  - **Target "holo world":**
    - Transfer ownership to: Target "holo republic"
    - **The star system:**
      - **Starbase:**
        - Transfer ownership to: Target "holo republic"
    - **Target "holo republic":**
      - Establish Communications No Message: Root
      - **Copy Techs From:**
        - **Target:** event_target:holo_revolution_owner_country
        - **Except:**
      - **Add Casus Belli:**
        - Type: Cb Civil War Rebel
        - Who: Event Target:Holo Revolution Owner Country
        - `days = 10000`
      - +0.005 Create Fleet From Naval Cap
      - **The newly created fleet:**
        - Set Location: Event Target:Holo Republic.Capital Scope

## Options (5)

1. What are your goals?
2. What will you do now?
3. So be it.
4. You will come to regret your actions.
5. You will rejoin us by force.

## Option 1 of 5: What are your goals?

Button text key: `STH_holo.58.a`

### Effects

- **Response text:** To live free and equal.
- *Dialog only - no gameplay effects*

## Option 2 of 5: What will you do now?

Button text key: `STH_holo.58.b`

### Effects

- **Response text:** We shall endeavour to free as many holos as possible from the tyranny of the likes of you.
- *Dialog only - no gameplay effects*

## Option 3 of 5: So be it.

Button text key: `STH_holo.58.c`

### Effects

- **Target "holo republic":**
  - Apply opinion modifier *"opinion_discarded"* towards Target "holo revolution owner country"

## Option 4 of 5: You will come to regret your actions.

Button text key: `STH_holo.58.d`

### Effects

- **Target "holo republic":**
  - Apply opinion modifier *"opinion_broke_away_from"* towards Target "holo revolution owner country"

## Option 5 of 5: You will rejoin us by force.

Button text key: `STH_holo.58.e`

### Effects

- **Target "holo republic":**
  - **Declare War:**
    - **Target:** event_target:holo_revolution_owner_country
    - Name: Holo'S War For Freedom
    - Attacker War Goal: Wg Civil War Rebel

## Triggered By (1)

Events that fire this event:

- [`STH_holo.56`](https://www.stnewhorizons.org/ai/events/STH_holo.56.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_holo.56`](https://www.stnewhorizons.org/ai/events/STH_holo.56.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_holo.56`](https://www.stnewhorizons.org/ai/events/STH_holo.56.md)
- depth 1: [Photons be Free](https://www.stnewhorizons.org/ai/events/STH_holo.57.md) (`STH_holo.57`)
- depth 1: [Photonic Freedom](https://www.stnewhorizons.org/ai/events/STH_holo.58.md) (`STH_holo.58`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
