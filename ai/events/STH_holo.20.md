# Photons be Free

- **Type:** Event
- **ID:** `STH_holo.20`
- **Listed in:** [Events > STH_holo](https://www.stnewhorizons.org/ai/events/groups/sth-holo.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.20](https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_holo` (faction: generic, category: misc, 19 events)
- **Title:** Photons be Free (text key `STH_holo.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_singing_doctor` ([image](https://www.stnewhorizons.org/pictures/DoctorDoctor.webp))
- **Source file:** `STH_holo_events.txt`

## Description

The debates in the streets will continue long after the debates in the courtrooms have concluded, but today marks a historical day, the \[Root.GetName\] has officially announced that holographic life deserves the same rights and privaledges held by their Organic counterparts.

The holograms are now free citizens to work and serve as they see fit.

## Trigger Conditions

The event can only fire if:

- Uses Holographic Technology: **yes**
- Has ascension perk **Photons be Free**
- **None of these:**
  - Country flag *"ap_holographical_freedom"* is set
  - Country flag *"ap_holographical_freedom_no"* is set

## Options (2)

1. Photons be Free.
2. No

## Option 1 of 2: Photons be Free.

Button text key: `STH_holo.20.a`

### Effects

- Set country flag *"ap_holographical_freedom"*
- **Every Owned Pop Group:**
  - **Where:**
    - Species class is **Hologram**
  - **Set Citizenship Type:**
    - Empire: Root
    - Type: Designated Unit
    - Cooldown: **yes**

### Flags set

`ap_holographical_freedom`

## Option 2 of 2: No

Button text key: `NO`

### Effects

- Set country flag *"ap_holographical_freedom_no"*

### Flags set

`ap_holographical_freedom_no`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Flags set by this event

`ap_holographical_freedom`, `ap_holographical_freedom_no`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
