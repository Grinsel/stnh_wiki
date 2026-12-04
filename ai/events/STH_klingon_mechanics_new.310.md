# Call for assistance

- **Type:** Event
- **ID:** `STH_klingon_mechanics_new.310`
- **Listed in:** [Events > STH_klingon_mechanics_new](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics-new.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.310](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics_new&selectedEvent=STH_klingon_mechanics_new.310)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics_new` (faction: klingon, category: misc, 54 events)
- **Title:** Call for assistance (text key `STH_klingon_mechanics_new.310.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_klingonShip` ([image](https://www.stnewhorizons.org/pictures/klingonShip.webp))
- **Source file:** `STH_klingon_mechanics2.txt`

## Description

With war declared against us, we can bring in our allies who have pledged to support us in our defensive wars.

Should they agree to uphold their commitment they will join us in our battles.

## Trigger Conditions

The event can only fire if:

- Country type is **Great House**
- Is at war
- **For any relation where:**
  - **Any one of:**
    - Country flag *"pledged_support_towards"* is set
    - *@event_target = true*
    - `great_house_war_country = true`
    - **Has Opinion Modifier:**
      - Who: Event Target:Great House War Country
      - Modifier: Support Pledged
- **FROM:**
  - **Any one of:**
    - **Using War Goal:**
      - Type: Wg House Feud
      - Owner: Defender

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"great_house_war_country"*
- **Random Relation:**
  - **Where:**
    - **Any one of:**
      - Country flag *"pledged_support_towards"* is set
      - *@event_target = true*
      - `great_house_war_country = true`
      - **Has Opinion Modifier:**
        - Who: Event Target:Great House War Country
        - Modifier: Support Pledged
  - Remember this as target *"great_house_war_pledged_supporter"*

## Options (2)

1. Call for aid.
2. Call for aid.

## Option 1 of 2: Call for aid.

Button text key: `STH_klingon_mechanics_new.310.a`

### Effects

- **Target "great house war pledged supporter":**
  - Trigger event [STH_klingon_mechanics_new.311](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.311.md) after 2 days

### Triggers events

- [A call for help](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.311.md) (`STH_klingon_mechanics_new.311`)

## Option 2 of 2: Call for aid.

Button text key: `STH_klingon_mechanics_new.310.a`

### Effects

- Large Fixed Unity Reward: **yes**

## Triggers (1)

Events this event fires:

- [A call for help](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.311.md) (`STH_klingon_mechanics_new.311`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Call for assistance](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.310.md) (`STH_klingon_mechanics_new.310`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Call for assistance](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.310.md) (`STH_klingon_mechanics_new.310`) <- **this event**
- depth 1: [A call for help](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.311.md) (`STH_klingon_mechanics_new.311`)
- depth 2: [Betrayed!](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics_new.312.md) (`STH_klingon_mechanics_new.312`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
