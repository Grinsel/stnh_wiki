# Raid Successful

- **Type:** Event
- **ID:** `STH_pirate.29`
- **Listed in:** [Events > STH_pirate](https://www.stnewhorizons.org/ai/events/groups/sth-pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.29](https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.29)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_pirate` (faction: generic, category: misc, 17 events)
- **Title:** Raid Successful (text key `STH_pirate.29.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_pirate_events.txt`

## Description

Our raiding party has successfully bypassed the would-be defenses standing in their way and returned to us with riches galore!

It is time for the captains to divide up the rewards and celebrate with their crews.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"raiding_country_overlord"*

## Options (5)

1. An excellent haul.
2. An excellent haul.
3. An excellent haul.
4. An excellent haul.
5. An excellent haul.

## Option 1 of 5: An excellent haul.

Button text key: `STH_pirate.29.a`

### Shows if

The option is only shown if:

- Country flag *"raiding_outcome_1"* is set

### Effects

- Gain Latinum +300, Energy Credits +2500, Luxuries +200, Alloys +5500, Minerals +6500, Deuterium +50

## Option 2 of 5: An excellent haul.

Button text key: `STH_pirate.29.a`

### Shows if

The option is only shown if:

- Country flag *"raiding_outcome_2"* is set

### Effects

- Gain Latinum +300, Energy Credits +3750, Luxuries +100, Alloys +5500, Minerals +4500, Deuterium +50, Food +1000, Kemocite +275

## Option 3 of 5: An excellent haul.

Button text key: `STH_pirate.29.a`

### Shows if

The option is only shown if:

- Country flag *"raiding_outcome_3"* is set

### Effects

- Gain Latinum +300, Energy Credits +3750, Luxuries +100, Alloys +5500, Minerals +4500, Deuterium +50, Food +1000, Kemocite +275

## Option 4 of 5: An excellent haul.

Button text key: `STH_pirate.29.a`

### Shows if

The option is only shown if:

- Country flag *"raiding_outcome_4"* is set

### Effects

- Gain Latinum +300, Energy Credits +500, Luxuries +100, Alloys +6000, Minerals +4500, Deuterium +100, Food +600, Topaline +275

## Option 5 of 5: An excellent haul.

Button text key: `STH_pirate.29.a`

### Shows if

The option is only shown if:

- Country flag *"raiding_outcome_5"* is set

### Effects

- Gain Latinum +300, Energy Credits +5000, Alloys +4000, Minerals +5000, Deuterium +50, Food +5000, Kemocite +50, Cordrazine +50

## Triggered By (1)

Events that fire this event:

- [\[raiding_target_planet.GetName\] Raided!](https://www.stnewhorizons.org/ai/events/STH_pirate.28.md) (`STH_pirate.28`) - via option 1 "We have been raided.", option 2 "This is a disaster.", option 3 "This is an outrage.", option 4 "How dare they!", option 5 "We must not let this happen again."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [\[raiding_target_planet.GetName\] Raided!](https://www.stnewhorizons.org/ai/events/STH_pirate.28.md) (`STH_pirate.28`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[raiding_target_planet.GetName\] Raided!](https://www.stnewhorizons.org/ai/events/STH_pirate.28.md) (`STH_pirate.28`)
- depth 1: [Raid Successful](https://www.stnewhorizons.org/ai/events/STH_pirate.29.md) (`STH_pirate.29`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
