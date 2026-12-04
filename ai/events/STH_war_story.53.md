# Battle of \[planet_cheron.GetName\]

- **Type:** Event
- **ID:** `STH_war_story.53`
- **Listed in:** [Events > STH_war_story](https://www.stnewhorizons.org/ai/events/groups/sth-war-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.53](https://www.stnewhorizons.org/events.html?namespace=STH_war_story&selectedEvent=STH_war_story.53)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war_story` (faction: generic, category: story, 88 events)
- **Title:** Battle of \[planet_cheron.GetName\] (text key `STH_war_story.53.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_war_story_events.txt`

## Description (6 variants)

The event text has 6 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 6

The operational picture around \[planet_cheron.GetName\] has been refined by Aenar-assisted pattern analysis supplied through the Andorian delegation. Starfleet cannot wholly account for the confidence of the projections, but the resulting attack windows and staging estimates are too coherent to ignore. If the Romulans truly mean to launch their next great blow from \[planet_cheron.GetName\], then we may now reach them before they are ready.

## Description variant 2 of 6

The Andorian review has hardened Starfleet's confidence. By comparing frontier reports, sensor gaps, and convoy timing, their officers believe the Romulans are using \[planet_cheron.GetName\] as a more substantial staging point than previously thought. Their findings do not demand reckless action, but they do argue that the Federation now has a clearer target than at any point since the war began.

## Description variant 3 of 6

The Council has authorised a rapid strike on \[planet_cheron.GetName\]. Starfleet believes the Romulans are concentrating forces there in preparation for a major offensive, and that only bold action now can break their momentum before it reaches \[Root.capital_scope.GetName\].

If we move quickly, victory at \[planet_cheron.GetName\] may shift the whole war.

## Description variant 4 of 6

After days of analysis and debate, Starfleet Intelligence is confident enough to recommend a measured offensive against \[planet_cheron.GetName\]. The Romulans appear to be using the world as a staging ground, and a controlled but decisive strike could deny them the initiative without overextending our fleet.

A victory at \[planet_cheron.GetName\] could reshape the conflict.

## Description variant 5 of 6

With fleet trains assembled and the frontier reinforced, the Federation is finally ready to move against \[planet_cheron.GetName\]. If Romulan logistics and staging operations there are as extensive as our officers believe, then a patient and well-supported strike may do more than win a battle: it may force the Star Empire to reconsider the war itself.

A victory at \[planet_cheron.GetName\] could be decisive.

## Description variant 6 of 6

Sirs, as the War against the Romulan's rages on our intelligence services have 'uncovered' strong evidence that the Romulans are using the planet \[planet_cheron.GetName\] as a massive staging ground to launch a full-scale offensive against \[Root.capital_scope.GetName\] in a bid to end the war quickly and cripple any chance we may have of launching a counter-offensive.

A victory at \[planet_cheron.GetName\] could go a long way in winning this war for either side.

## Trigger Conditions

The event can only fire if:

- Is at war with Target "romulan star empire"
- Is player-controlled
- **Not:** Global flag *"battle_of_cheron_started"* is set
- **Not:** Global flag *"battle_of_cheron_finished"* is set
- **Not:** Global flag *"battle_of_cheron_resolved"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - **Not:** Leader Class: Scientist
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 100`
      - Is Military Leader: **yes**
  - Remember this as target *"ufp_security_expert"*
- **If the following is true:**
  - **Any Galaxy Planet:**
    - Has Carrier Flag: Planet Cheron
    - Is owned by Target "romulan star empire" OR Is owned by Target "garidian republic"
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Planet Cheron
    - Remember this globally as target *"planet_cheron"*
- **Otherwise:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Is not the capital
      - Is owned by Target "romulan star empire"
    - Remember this globally as target *"planet_cheron"*

## Options (2)

1. Prepare an attack.
2. It is too risky.

## Option 1 of 2: Prepare an attack.

Button text key: `STH_war_story.53.a`

### Effects

- **Enable special project:**
  - Name: Battle of \[planet_cheron.GetName\]
  - Location: Event Target:Planet Cheron

## Option 2 of 2: It is too risky.

Button text key: `STH_war_story.53.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_war_story.128](https://www.stnewhorizons.org/ai/events/STH_war_story.128.md) after 2 days

### Triggers events

- [Cheron Held in Reserve](https://www.stnewhorizons.org/ai/events/STH_war_story.128.md) (`STH_war_story.128`)

## Triggered By (1)

Events that fire this event:

- [`STH_war_story.112`](https://www.stnewhorizons.org/ai/events/STH_war_story.112.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Cheron Held in Reserve](https://www.stnewhorizons.org/ai/events/STH_war_story.128.md) (`STH_war_story.128`) - from option 2

## Event Chain

Part of a chain of 34 events linked by triggering. Chain start: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Failed to Defend our Planet](https://www.stnewhorizons.org/ai/events/STH_war_story.41.md) (`STH_war_story.41`)
- depth 1: [Weak Federation](https://www.stnewhorizons.org/ai/events/STH_war_story.43.md) (`STH_war_story.43`)
- depth 2: [Romulans Declare War](https://www.stnewhorizons.org/ai/events/STH_war_story.44.md) (`STH_war_story.44`)
- depth 3: [Federation War Council](https://www.stnewhorizons.org/ai/events/STH_war_story.110.md) (`STH_war_story.110`)
- depth 4: [`STH_war_story.112`](https://www.stnewhorizons.org/ai/events/STH_war_story.112.md)
- depth 5: [Battle of \[planet_cheron.GetName\]](https://www.stnewhorizons.org/ai/events/STH_war_story.53.md) (`STH_war_story.53`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
