# The Great Time-Ship

- **Type:** Event
- **ID:** `sth_krenim_flavour.52`
- **Listed in:** [Events > sth_krenim_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-krenim-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.52](https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_krenim_flavour` (faction: generic, category: misc, 23 events)
- **Title:** The Great Time-Ship (text key `sth_krenim_flavour.52.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_krenim_timeship` ([image](https://www.stnewhorizons.org/pictures/krenim_timeship.webp))
- **Source file:** `STH_krenim_flavour_events.txt`

## Description

Annorax explains that the power requirements of the Time Ship will be larger then anything seen in the Imperium before, a new Temporal Power Core will need to be specifically constructed in order to power the vessel.

## Trigger Conditions

The event can only fire if:

- Country flag *"krenim_imperium"* is set
- Has adopted tradition **Eternity Begins**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"completed_krenim_timeship_reactor"*

## Options (1)

1. To the restoration of the Krenim.

## Option 1 of 1: To the restoration of the Krenim.

Button text key: `sth_krenim_flavour.52.a`

### Effects

- Add Research Option: Chroniton Reactor Core

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`completed_krenim_timeship_reactor`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
