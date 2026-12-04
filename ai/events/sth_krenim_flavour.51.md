# The Great Time-Ship

- **Type:** Event
- **ID:** `sth_krenim_flavour.51`
- **Listed in:** [Events > sth_krenim_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-krenim-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.51](https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_krenim_flavour` (faction: generic, category: misc, 23 events)
- **Title:** The Great Time-Ship (text key `sth_krenim_flavour.51.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_krenim_timeship` ([image](https://www.stnewhorizons.org/pictures/krenim_timeship.webp))
- **Source file:** `STH_krenim_flavour_events.txt`

## Description

Annorax is ready to present the next breakthrough in his bid to restore the Krenim Imperium to its former glory. The Temporal Jump Drive will produce enough power output to keep the timeship in a state of perpetual flux and travel great distances unbound by the normal flow of time.

## Trigger Conditions

The event can only fire if:

- Country flag *"krenim_imperium"* is set
- Has adopted tradition **Thief of time**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"completed_krenim_timeship_jump"*

## Options (1)

1. To the restoration of our glory.

## Option 1 of 1: To the restoration of our glory.

Button text key: `sth_krenim_flavour.51.a`

### Effects

- Add Research Option: Chroniton Displacement Jump Drive

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`completed_krenim_timeship_jump`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
