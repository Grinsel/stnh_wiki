# Activity Near \[borg_target_invasion.GetName\] Border

- **Type:** Event
- **ID:** `STH_borg_story.116`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.116](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.116)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Activity Near \[borg_target_invasion.GetName\] Border (text key `STH_borg_story.116.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borg_scoop` ([image](https://www.stnewhorizons.org/pictures/borg_scoop.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Our Assimilation Cube reports that it has arrived at the \[borg_target_invasion.GetName\] border, and has begun probing \[borg_target_invasion.owner_species.GetName\] defenses. It has already assimilated a number of starships and colonies, and has amassed a significant stockpile of raw materials and drones. It will not be long before it has enough resources to commence the invasion of \[borg_planet_target.GetName\].

## Description variant 2 of 3

Reports are coming in from independent colonies at the far reaches of our territory that transports, passenger ships, and even whole outposts have gone silent. There are vague rumors of a colossal cuboid ship that is slowly making its way towards our core systems, gathering resources as it progresses.

This could be the start of an attack. Our top military leaders are recommending we begin preparing our defences around \[Root.capital_scope.GetName\]. If our suspicions are correct, we could be in grave danger.

## Description variant 3 of 3

Reports are coming in from our intelligence network that transports, passenger ships, and even whole outposts on the \[borg_target_invasion.GetName\] border have gone silent. There are vague rumors of a colossal cuboid ship that is allegedly responsible for these incidents.

This could be the start of an attack on the \[borg_target_invasion.GetName\]. Our top military leaders are recommending we begin preparing our own forces, in the event that this danger spreads to other parts of the quadrant.

## Options (3)

1. Their culture will adapt to service ours.
2. We should investigate this at once.
3. What could this mean?

## Option 1 of 3: Their culture will adapt to service ours.

Button text key: `STH_borg_story.116.a`

### Shows if

The option is only shown if:

- Country flag *"the_borg_collective"* is set

## Option 2 of 3: We should investigate this at once.

Button text key: `STH_borg_story.116.b`

### Shows if

The option is only shown if:

- Is the same as Target "borg target invasion"

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Is Within Borders Of: Event Target:Borg Target Invasion
    - Is not a colony
    - Is not the capital
    - **Distance:**
      - Source: Event Target:Borg Target Invasion Destination
      - +1 Min Jumps
      - +2 Max Jumps
    - **Distance:**
      - Source: Event Target:Borg Planet Target
      - +3 Min Jumps
  - Remember this as target *"borg_target_investigation_location"*
- **If the following is true:**
  - **Not:** Target "borg target investigation location" exists
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Is not the capital
      - **Distance:**
        - Source: Event Target:Borg Planet Target
        - +3 Min Jumps
    - Remember this as target *"borg_target_investigation_location"*
- **Enable special project:**
  - Name: Investigate Mysterious Disappearances
  - Location: Event Target:Borg Target Investigation Location

## Option 3 of 3: What could this mean?

Button text key: `STH_borg_story.116.c`

### Shows if

The option is only shown if:

- Is Neighbor Of: Event Target:Borg Target Invasion
- **Not:** Country flag *"the_borg_collective"* is set

## Triggered By (1)

Events that fire this event:

- [Assimilation Cube Ready](https://www.stnewhorizons.org/ai/events/STH_borg_story.56.md) (`STH_borg_story.56`) - via option 1 "Return to primary operations."

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md)
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md)
- depth 2: [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`)
- depth 3: [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md)
- depth 4: [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`)
- depth 5: [Assimilation Cube Ready](https://www.stnewhorizons.org/ai/events/STH_borg_story.56.md) (`STH_borg_story.56`)
- depth 6: [Activity Near \[borg_target_invasion.GetName\] Border](https://www.stnewhorizons.org/ai/events/STH_borg_story.116.md) (`STH_borg_story.116`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
