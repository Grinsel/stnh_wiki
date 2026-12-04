# The Great Time-Ship

- **Type:** Event
- **ID:** `sth_krenim_flavour.56`
- **Listed in:** [Events > sth_krenim_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-krenim-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.56](https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.56)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_krenim_flavour` (faction: generic, category: misc, 23 events)
- **Title:** The Great Time-Ship (text key `sth_krenim_flavour.56.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_krenim_annorax` ([image](https://www.stnewhorizons.org/pictures/annorax.webp))
- **Source file:** `STH_krenim_flavour_events.txt`

## Description

\[Root.GetLeaderTitle\], we have been approached by one of our scientists, a man named Annorax, he claims he has mastered time itself. He has created the ability to move an item out of phase with our time stream making advances on already formidable advances in temporal science.

Annorax promises with his help he will restore our Imperium to its former glory.

## Trigger Conditions

The event can only fire if:

- Country flag *"krenim_imperium"* is set
- Has adopted tradition **Masters of Time Traditions**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"completed_krenim_timeship_start"*

## Options (1)

1. Proceed.

## Option 1 of 1: Proceed.

Button text key: `sth_krenim_flavour.56.a`

## Flags set by this event

`completed_krenim_timeship_start`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
