# Ancient Starmap

- **Type:** Event
- **ID:** `STH_onaction.1020`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.1020](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.1020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** Ancient Starmap (text key `STH_onaction.1020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoran_lightship` ([image](https://www.stnewhorizons.org/pictures/bajoran_lightship.webp))
- **Source file:** `STH_onaction_events.txt`

## Description

Our new vassal \[This.GetName\] has a long-renowned tradition of space exploration, which has resulted in them collecting and recording star maps from their earliest ventures into space, they are now offering us those maps as a sign of respect.

## Trigger Conditions

The event can only fire if:

- The source exists
- **Any one of:**
  - Country flag *"bajoran_republic"* is set
  - Country flag *"baku_community"* is set
  - Country flag *"dorvan_nations"* is set
  - Country flag *"skrreean_republic"* is set
  - Country flag *"monean_maritime_sovereignty"* is set
  - Country flag *"kazon_sects"* is set
- **FROM:**
  - **Not:** Has Specimen: Ancient Star Charts

## Options (1)

1. A valuable find.

## Option 1 of 1: A valuable find.

Button text key: `STH_onaction.1020.a`

### Effects

- **FROM:**
  - **Give Specimen:**
    - Key: Ancient Star Charts
    - Origin: Our new vassal has a long-renowned tradition of space exploration, collecting and recording star maps from its earliest ventures into space and now offering them to us as a sign of respect.

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_becoming_subject`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
