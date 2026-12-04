# Counter-Intelligence

- **Type:** Event
- **ID:** `STH_operation.2572`
- **Listed in:** [Events > STH_operation](https://www.stnewhorizons.org/ai/events/groups/sth-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2572](https://www.stnewhorizons.org/events.html?namespace=STH_operation&selectedEvent=STH_operation.2572)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operation` (faction: generic, category: misc, 34 events)
- **Title:** Counter-Intelligence (text key `STH_operation.2572.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_operation_events.txt`

## Description

After conducting a thorough sweep of the \[Root.GetName\] security network, Spymaster \[from.spynetwork.leader.GetName\] reports having found no evidence of any widespread \[from.target.GetAdj\] spy network operating within our borders.

With no foreign operations detected, our operative was able to focus on boosting our internal security practices, with several notable improvements being made.

## Trigger Conditions

The event can only fire if:

- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has active modifier **Improved Security Practices**
- **Then do:**
  - Remove modifier **"Improved Security Practices"**
- Apply modifier **"Improved Security Practices"** for 3600 days
- Set country flag *"recent_counter_spy"* (2160 days)
- **The source -> Spynetwork:**
  - **Set Saved Date:**
    - Key: Recent Counter Spy
    - +2160 Days From Present
    - +2160 Expires

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Espionage Operation: From

## Flags set by this event

`recent_counter_spy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
