# The Great Time-Ship

- **Type:** Event
- **ID:** `sth_krenim_flavour.55`
- **Listed in:** [Events > sth_krenim_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-krenim-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.55](https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.55)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_krenim_flavour` (faction: generic, category: misc, 23 events)
- **Title:** The Great Time-Ship (text key `sth_krenim_flavour.55.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_krenim_timeship` ([image](https://www.stnewhorizons.org/pictures/krenim_timeship.webp))
- **Source file:** `STH_krenim_flavour_events.txt`

## Description

Finally the moment that Annorax has been waiting for has arrived, a lifetime of waiting to restore the Krenim Imperium to its once glorious state has arrived. All the components are in place, the time ship is ready to begin its journey. Once researched and constructed at a temporal shipyards, the massive Time-Ship will be a once in a generation vessel capable of bringing the Krenim Imperium back to where it belongs.

## Trigger Conditions

The event can only fire if:

- Country flag *"krenim_imperium"* is set
- Has adopted tradition **Time Traditions Finished**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"completed_krenim_timeship_finished"*

## Options (1)

1. Our time is now.

## Option 1 of 1: Our time is now.

Button text key: `sth_krenim_flavour.55.a`

### Effects

- Add Research Option: Annoraxian Timeship designs
- **Create a new leader:**
  - Class: Commander
  - Name: Annorax
  - Gender: Male
  - +60 Set Age
  - +5 Skill
  - Species: Event Target:KrenimSpecies
  - **Traits:**
    - Trait: Fleet Logistician
    - Trait: Unyielding
    - Trait: Not of our time
  - **Effect:**
    - Recruitable: **yes**
    - Change Leader Portrait: CharAnnorax
    - Set leader flag *"annorax"*
    - Hero Recruit Message: **yes**

### Flags set

`annorax`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`annorax`, `completed_krenim_timeship_finished`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
