# enclave.375

- **Type:** Event
- **ID:** `enclave.375`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.375](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.375)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title text key:** `enclave.375` (this key has no text in the game's localisation files)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:salvager_system`
- **Picture:** `sth_GFX_evt_space_debris` ([image](https://www.stnewhorizons.org/pictures/space_debris.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description

Our offensive in the \[salvager_system.GetName\] system was a resounding success. The \[FROM.GetName\] is destroyed, and the few remaining survivors have scattered to the void. With their facilities in ruin, their petty services are a thing of the past. The galaxy is well rid of them.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"destroyed_salvager"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- Gain Alloys +7000, Energy Credits +1500

## Flags set by this event

`destroyed_salvager`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
