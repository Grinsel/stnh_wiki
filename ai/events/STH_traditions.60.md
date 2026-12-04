# The Spirit of Kahless

- **Type:** Event
- **ID:** `STH_traditions.60`
- **Listed in:** [Events > STH_traditions](https://www.stnewhorizons.org/ai/events/groups/sth-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.60](https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.60)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_traditions` (faction: generic, category: misc, 22 events)
- **Title:** The Spirit of Kahless (text key `STH_traditions.60.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_qoNos` ([image](https://www.stnewhorizons.org/pictures/qoNos.webp))
- **Source file:** `STH_tradition_events.txt`

## Description

The spirit of Kahless lives in the heart of every Klingon warrior, no matter which house or faction. The Call of Kahless strengthens the bonds between the Great Houses and the Empire. Uniting the Klingons and making the empire powerful.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- Has Active Tradition: Ever Victorious OR Has adopted tradition **Ever Victorious**

## Options (1)

1. Qapla.

## Option 1 of 1: Qapla.

Button text key: `STH_traditions.60.a`

### Effects

- **For every country:**
  - **Where:**
    - Is Great House Country: **yes**
  - Apply opinion modifier *"opinion_tr_klingon_2_5"* towards Target "klingon empire"

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
