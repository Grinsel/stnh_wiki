# STH_klingon_houses.3050

- **Type:** Event
- **ID:** `STH_klingon_houses.3050`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3050](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3050)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_houses.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- Has Active Tradition: Soldiers of the Empire
- Is at war
- **Not:** Country flag *"great_house_war_muster_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"great_house_war_muster_cooldown"* (360 days)
- Remember this as target *"klingon_empire"*
- **Every Subject:**
  - **Where:**
    - Is Loyal Great House Country: **yes**
  - Set country flag *"great_house_answered_muster"* (720 days)
  - Set variable *"houseWarContribution"* = 2
  - Apply opinion modifier *"triggered_soldiers_of_the_empire"* towards Target "klingon empire"
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
    - +5 Add Loyalty
  - **The root scope:**
    - Gain Alloys +75, Unity +50
- **Every Subject:**
  - **Where:**
    - Is Disloyal Great House Country: **yes**
  - Set country flag *"great_house_refused_muster"* (720 days)
  - Set variable *"houseWarContribution"* = -1
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "klingon empire"
    - -5 Add Loyalty
- **If the following is true:**
  - Is player-controlled
- **Then do:**
  - Trigger event [STH_klingon_houses.3052](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3052.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_beginning`

## Triggers (1)

Events this event fires:

- [Imperial War Muster](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3052.md) (`STH_klingon_houses.3052`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_klingon_houses.3050`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3050.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_houses.3050`](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3050.md) <- **this event**
- depth 1: [Imperial War Muster](https://www.stnewhorizons.org/ai/events/STH_klingon_houses.3052.md) (`STH_klingon_houses.3052`)

## Flags set by this event

`great_house_answered_muster`, `great_house_refused_muster`, `great_house_war_muster_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
