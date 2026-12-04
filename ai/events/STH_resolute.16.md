# Tech falls into enemy hands

- **Type:** Event
- **ID:** `STH_resolute.16`
- **Listed in:** [Events > STH_resolute](https://www.stnewhorizons.org/ai/events/groups/sth-resolute.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.16](https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_resolute` (faction: generic, category: misc, 17 events)
- **Title:** Tech falls into enemy hands (text key `STH_resolute.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_centaur_class_damaged` ([image](https://www.stnewhorizons.org/pictures/centaur_class_damaged.webp))
- **Source file:** `STH_resolute_events.txt`

## Description

Our failure to secure our missing scientist has resulted in an unexpected bonus for \[resolute_theat_country.GetName\] who were able to capture the scientist and their research, which will no doubt prove extremely beneficial to their own warp propulsion efforts and provide them with a significant advantage. As for our scientist, we can assume that they are now missing in action and lost to us forever.

## Options (1)

1. This could be a mistake.

## Option 1 of 1: This could be a mistake.

Button text key: `STH_resolute.16.a`

### Effects

- **Target "resolute science leader exiled":**
  - **Kill leader:**
    - Show Notification: **yes**
- **Target "resolute theat country":**
  - Set global flag *"sth_super_dilithium"*
  - Set country flag *"sth_super_dilithium"*
  - **If the following is true:**
    - **Not:** Has active modifier **Super-Dilithium Drive Integration**
  - **Then do:**
    - Apply modifier **"Super-Dilithium Drive Integration"** for -1 days

### Flags set

`sth_super_dilithium`

## Flags set by this event

`sth_super_dilithium`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
