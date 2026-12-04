# Vivarium Repopulation Project

- **Type:** Event
- **ID:** `grand_archive.4580`
- **Listed in:** [Events > grand_archive](https://www.stnewhorizons.org/ai/events/groups/grand-archive.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.4580](https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.4580)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `grand_archive` (faction: generic, category: misc, 13 events)
- **Title:** Vivarium Repopulation Project (text key `grand_archive.4580.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_exhibition_grand_archive` ([image](https://www.stnewhorizons.org/pictures/exhibition_grand_archive.webp))
- **Source file:** `grand_archive_events.txt`

## Description

Now that a new Grand Archive has been established in \[from.GetName\], we have an opportunity to restore much of what was lost from our Vivarium.

Genetic Material from each Space Fauna species we have previously raised has been preserved, and with enough resources we can clone new hatchlings.

## Trigger Conditions

The event can only fire if:

- Country flag *"grand_archive_destroyed"* is set
- Has Any Dna: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"grand_archive_destroyed"*
- Set variable *"repopulate_cost"* = value:vivarium_repopulation_cost

## Options (1)

1. No, we need these resources.

## Option 1 of 1: No, we need these resources.

Button text key: `grand_archive.4580.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
