# The Great Drought

- **Type:** Event
- **ID:** `STH_cardassian_flavour.31`
- **Listed in:** [Events > STH_cardassian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.31](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_flavour` (faction: cardassian, category: misc, 22 events)
- **Title:** The Great Drought (text key `STH_cardassian_flavour.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cardassiaPrime` ([image](https://www.stnewhorizons.org/pictures/cardassiaPrime.webp))
- **Source file:** `STH_cardassian_flavour_events.txt`

## Description

The rains have failed across the Cardassian System. Reservoirs are falling, crop yields are collapsing, and emergency reports from the home system speak of ration queues stretching beneath the heat-haze of the capital.

The Detapa Council demands calm. Central Command demands discipline. The Union demands a solution. There are two paths before us: allow the civilian apparatus of the home system to endure the burden directly, or divert laboratories, industrial planning offices, and state research bureaus into a vast recovery programme.

## Trigger Conditions

The event can only fire if:

- Country flag *"cardassian_union"* is set
- **Not:** Country flag *"sth_cardassian_great_drought_resolved"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_cardassian_great_drought_resolved"*

## Options (2)

1. The home system will endure.
2. Divert the Union's research apparatus.

## Option 1 of 2: The home system will endure.

Button text key: `STH_cardassian_flavour.31.a`

**Tooltip:** *Owned colonies in the Cardassian home system gain The Great Drought for 10 years, severely reducing Food output.* (key `STH_cardassian_flavour.31.a.tt`)

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - The capital planet exists
  - **Then do:**
    - **The capital planet -> The star system:**
      - **Every System Planet:**
        - **Where:**
          - Is a colony
          - The owner exists
          - **The owner:**
            - Is the same as The root scope
        - Apply modifier **"The Great Drought"** for 36000 days

## Option 2 of 2: Divert the Union's research apparatus.

Button text key: `STH_cardassian_flavour.31.b`

### Effects

- Apply modifier **"Drought Recovery Programme"** for 36000 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

## Triggered By (2)

Events that fire this event:

- [`STH_cardassian_flavour.30`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.30.md) - via its own effects (not a specific option)
- [`STH_fix.1001`](https://www.stnewhorizons.org/ai/events/STH_fix.1001.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_cardassian_flavour.30`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.30.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_cardassian_flavour.30`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.30.md)
- depth 1: [The Great Drought](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.31.md) (`STH_cardassian_flavour.31`) <- **this event**
- depth 2: [`STH_fix.1001`](https://www.stnewhorizons.org/ai/events/STH_fix.1001.md)

## Flags set by this event

`sth_cardassian_great_drought_resolved`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
