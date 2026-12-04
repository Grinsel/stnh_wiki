# A long lost leader returns

- **Type:** Event
- **ID:** `STH_lonely_among_us.13`
- **Listed in:** [Events > STH_lonely_among_us](https://www.stnewhorizons.org/ai/events/groups/sth-lonely-among-us.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.13](https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.13)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_lonely_among_us` (faction: generic, category: anomaly, 15 events)
- **Title:** A long lost leader returns (text key `STH_lonely_among_us.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_eyeOfTheNeedle1` ([image](https://www.stnewhorizons.org/pictures/eyeOfTheNeedle1.webp))
- **Source file:** `STH_anomaly_lonely_among_us.txt`

## Description

After arriving at the location of the strange message in \[lonely_leader_pick_up.Solar_System.GetName\] system \[Root.GetName\]'s crew locate the derelict freighter ship there with one lifeform aboard.

After transporting the lifeform aboard \[Root.GetName\] it is discovered that the individual in question is in fact one of our former scientists who has returned from the travels with the energy nebula bringing wast amounts of new information about the galaxy.

After passing rigorous medical tests aboard \[Root.GetName\] the rescued leader is allowed to assume the command of the vessel.

## Options (1)

1. All this acquired knowledge will surely benefit us.

## Option 1 of 1: All this acquired knowledge will surely benefit us.

Button text key: `STH_lonely_among_us.13.a`

### Effects

- **The fleet:**
  - Set Leader: Lonely Among Us Anomaly Leader
- **The owner:**
  - **Medium Scaling Research Reward:**
    - Research Type: Engineering Research
  - **Medium Scaling Research Reward:**
    - Research Type: Physics Research
  - **Large Scaling Research Reward:**
    - Research Type: Society Research
  - Remove country flag *"lonely_among_us_leader_exile"*
- **The leader:**
  - Set Age: This.Lonely Leader Age
  - +825 Add Experience
- Remove global flag *"lonely_among_us"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
