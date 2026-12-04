# The Great Time-Ship

- **Type:** Event
- **ID:** `sth_krenim_flavour.54`
- **Listed in:** [Events > sth_krenim_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-krenim-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.54](https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.54)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_krenim_flavour` (faction: generic, category: misc, 23 events)
- **Title:** The Great Time-Ship (text key `sth_krenim_flavour.54.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_krenim_timeship` ([image](https://www.stnewhorizons.org/pictures/krenim_timeship.webp))
- **Source file:** `STH_krenim_flavour_events.txt`

## Description

Annorax points out that in order to keep the Time Ship safe a new form of shielding will be required because should the temporal shielding fail or should our foe gain access to our temporal resonance frequency then the transition to normal space time could be catastrophic.

## Trigger Conditions

The event can only fire if:

- Country flag *"krenim_imperium"* is set
- Has adopted tradition **Time and Tide**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"completed_krenim_timeship_shield"*

## Options (1)

1. Our time is at hand.

## Option 1 of 1: Our time is at hand.

Button text key: `sth_krenim_flavour.54.a`

### Effects

- Add Research Option: Chroniton Displacement Shielding

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`completed_krenim_timeship_shield`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
