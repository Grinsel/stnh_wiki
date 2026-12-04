# \[Root.Owner.GetSubMantleUpper\] Aliens

- **Type:** Event
- **ID:** `colony.53`
- **Listed in:** [Events > colony](https://www.stnewhorizons.org/ai/events/groups/colony.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.53](https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.53)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `colony` (faction: generic, category: colony, 16 events)
- **Title:** \[Root.Owner.GetSubMantleUpper\] Aliens (text key `colony.53.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `colony_events.txt`

## Description

Is this thing on? Can you see us, surfacers? We understand you hail from the Great Nothing that lies upwards, beyond the stone. It was assumed nothing living could exist there, but evidently this is not so. What are your intentions?

## Options (3)

1. Tell us about yourselves.
2. We would like to coexist in peace.
3. Submit or be destroyed.

## Option 1 of 3: Tell us about yourselves.

Button text key: `colony.53.a`

### Effects

- **Response text:** Our empire stretches across every pocket of the known world. Only the Great Nothing lies beyond our reach. We have many fine cities, supported by lichen farms and the fish we catch in large rivers flowing through our tunnels. This has been our way for thousands of years. Our diggers heard the faint echoes of your cities through the stone, and we decided to investigate.
- *Dialog only - no gameplay effects*

## Option 2 of 3: We would like to coexist in peace.

Button text key: `colony.53.b`

**Tooltip:** *The underground areas will give us more room for expansion!* (key `underground_expansion_tooltip`)

### Effects

- **Response text:** Then so we shall, surfacer! Let us share this world together in the spirit of peace. We would be most interested in trading with your people. I believe we have much to offer one another. We shall return to our cities and make the arrangements.
- ***Behind the scenes:***
  - **FROM:**
    - Set Carrier Flag: Seismic Disturbance Friendly
- **FROM:**
  - Apply modifier **"Subterranean Civilization"** for -1 days
  - Add deposit: **Subterranean Contact Zone**

## Option 3 of 3: Submit or be destroyed.

Button text key: `colony.53.c`

### Effects

- **Response text:** Ha! It is you who will submit to us! We could have lived side by side in peace, but now our armies will claim the Great Nothing and annex it to our empire. It has always been our destiny to rule all of creation.
- ***Behind the scenes:***
  - **FROM:**
    - **Carrier Event:**
      - Id: Colony.54
      - `days = 35`
      - +40

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
