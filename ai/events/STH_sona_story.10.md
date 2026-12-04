# Setting up the Duckblind

- **Type:** Event
- **ID:** `STH_sona_story.10`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.10](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.10)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** Setting up the Duckblind (text key `STH_sona_story.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_baku_duckblind` ([image](https://www.stnewhorizons.org/pictures/baku_duckblind.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

The combined efforts of \[Root.Owner.GetName\] and the Son'a Command soon managed to get the new Duckblind facility set up under the direction of \[Leader.GetName\]. The Son'a's technology has allowed more efficient ways to conceal the facility and deploy the operation in a quick time.

With state-of-the-art sensors and personalised cloaking devices this operation allows for a unique chance to observe the Ba'ku culture whilst observing firsthand the effects of the radiation on the population.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Arrange an away team.

## Option 1 of 1: Arrange an away team.

Button text key: `STH_site_pahvo_music.1.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Physics Research
- **The source:**
  - +1 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
