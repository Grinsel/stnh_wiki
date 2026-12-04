# Failed to Defend our Planet

- **Type:** Event
- **ID:** `STH_war_story.41`
- **Listed in:** [Events > STH_war_story](groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.41](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.41)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Failed to Defend our Planet (text key `STH_war_story.41.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_war_story_events.txt`

## Description

Our failure to defend our colony has not gone unnoticed by those worlds in and outside of the Federation, our security experts point out that this makes us appear weak and ripe for invasion.

What little advance we may have had to go on the front foot has now been lost. We can only wait and see what will happen next.

## Options (1)

1. We must wait.

## Option 1 of 1: We must wait.

Button text key: `STH_war_story.41.a`

### Effects

- Set country flag *"rom_earth_war_nuke_fail_2"*
- Gain Unity -10, Influence -30
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_war_story.43](STH_war_story.43.md) after 2 days

### Triggers events

- [Weak Federation](STH_war_story.43.md) (`STH_war_story.43`)

### Flags set

`rom_earth_war_nuke_fail_2`

## Triggers (1)

Events this event fires:

- [Weak Federation](STH_war_story.43.md) (`STH_war_story.43`) - from option 1

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](STH_war_story.41.md) (`STH_war_story.41`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Failed to Defend our Planet](STH_war_story.41.md) (`STH_war_story.41`) <- **this event**
- depth 1: [Weak Federation](STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [Federation War Council](STH_war_story.110.md) (`STH_war_story.110`)
- depth 3: [`STH_war_story.118`](STH_war_story.118.md)
- depth 3: [`STH_war_story.119`](STH_war_story.119.md)
- depth 3: [Message from Earth](STH_war_story.52.md) (`STH_war_story.52`)
- depth 4: [Andorian Intelligence Review](STH_war_story.111.md) (`STH_war_story.111`)
- depth 4: [`STH_war_story.112`](STH_war_story.112.md)
- depth 4: [`STH_war_story.125`](STH_war_story.125.md)
- depth 4: [`STH_war_story.124`](STH_war_story.124.md)
- depth 4: [Romulan Operational Briefing](STH_war_story.120.md) (`STH_war_story.120`)
- depth 5: [Battle of \[planet_cheron.GetName\]](STH_war_story.53.md) (`STH_war_story.53`)
- depth 5: [Shadows over Cheron](STH_war_story.127.md) (`STH_war_story.127`)
- depth 5: [`STH_war_story.136`](STH_war_story.136.md)
- depth 5: [The Cheron Concentration](STH_war_story.121.md) (`STH_war_story.121`)
- depth 5: [The Cheron Trap](STH_war_story.122.md) (`STH_war_story.122`)
- depth 5: [The Cheron Feint](STH_war_story.123.md) (`STH_war_story.123`)
- depth 6: [Cheron Held in Reserve](STH_war_story.128.md) (`STH_war_story.128`)
- depth 6: [Victory at \[planet_cheron.GetName\]](STH_war_story.56.md) (`STH_war_story.56`)
- depth 7: [Earth Holds Back at Cheron](STH_war_story.129.md) (`STH_war_story.129`)
- depth 7: [The Cheron Assessment](STH_war_story.113.md) (`STH_war_story.113`)
- depth 7: [Cheron Reconsidered](STH_war_story.126.md) (`STH_war_story.126`)
- depth 7: [`STH_war_story.137`](STH_war_story.137.md)
- depth 3: [Attack Averted](STH_war_story.50.md) (`STH_war_story.50`)
- depth 4: [Confront the Romulans](STH_war_story.51.md) (`STH_war_story.51`)
- depth 4: [`STH_war_story.135`](STH_war_story.135.md)
- depth 4: [Message from Earth](STH_war_story.58.md) (`STH_war_story.58`)
- depth 5: [Message from Earth](STH_war_story.60.md) (`STH_war_story.60`)
- depth 5: [`STH_war_story.134`](STH_war_story.134.md)
- depth 6: [Romulan Empire Stands Down](STH_war_story.59.md) (`STH_war_story.59`)
- depth 6: [Battle of \[planet_cheron.GetName\]](STH_war_story.54.md) (`STH_war_story.54`)
- depth 7: [Empty Orbit at Cheron](STH_war_story.114.md) (`STH_war_story.114`)
- depth 7: [Victory at \[planet_cheron.GetName\]](STH_war_story.55.md) (`STH_war_story.55`)

## Flags set by this event

`rom_earth_war_nuke_fail_2`

---

[Events index](index.md) | [All areas](../index.md)
