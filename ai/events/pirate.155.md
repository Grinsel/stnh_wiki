# Brigands' Blockade at \[thalassocracy_target_system.GetName\]

- **Type:** Event
- **ID:** `pirate.155`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.155](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.155)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `pirate` (faction: generic, category: misc, 27 events)
- **Title:** Brigands' Blockade at \[thalassocracy_target_system.GetName\] (text key `pirate.155.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:thalassocracy_target_system`
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `pirate_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Representatives of the \[root.GetName\]: a temporary blockade is now in effect at \[thalassocracy_target_system.GetName\]. Processing and transportation of food and minerals through this system are now subject to seizure by External Customs and Acquisitions officers of the \[thalassocracy_country.GetName\]. All non-merchant vessels will be turned away, or else fired upon. These conditions shall remain in effect until our ECA quotas can be met.

Sometimes these customs checks can be stressful. We understand. Co-operate, and no one need be harmed. And please, rest assured that every grain and ore we solemnly claim will be put to good use within the \[thalassocracy_species.GetName\] eco-hab propagation scheme. We are grateful for your consideration.

For a brighter, self-made future!

**Condition** (this text is used if):

- Is a regular empire

## Description variant 2 of 3

Representative construct of the \[root.GetName\]: a blockade is now in effect at \[thalassocracy_target_system.GetName\]. Any and all machine units in this region are henceforth subjects of the \[thalassocracy_country.GetName\]; they will be made to service us. Resisting fleets will be fired upon.

We appreciate that this operation may represent a material inconvenience to you. We assure you that it will conclude, once our External Customs and Acquisitions officers meet their designated quotas. Surely you can understand the pressures of a directive like ours.

A worthy sense of purpose awaits your re-programmed drones within the \[thalassocracy_species.GetName\] eco-hab propagation scheme. For a brighter, self-made future!

**Condition** (this text is used if):

- Is a Machine Empire

## Description variant 3 of 3

Representative entity of the \[root.GetName\]: a temporary blockade is now in effect at \[thalassocracy_target_system.GetName\]. Processing and transportation of food and minerals through this system are now subject to seizure by External Customs and Acquisitions officers of the \[thalassocracy_country.GetName\]. All non-merchant vessels will be turned away, or else fired upon. These conditions shall remain in effect until our ECA quotas can be met.

Sometimes these customs checks can be stressful. We understand. Co-operate, and no \[root.GetIndividualNamePlural\] need be harmed or otherwise inconvenienced. And please, rest assured that every grain and ore we claim will go to good homes within the \[thalassocracy_species.GetName\] eco-hab propagation scheme. We are grateful for your collective consideration.

For a brighter, self-made future!

**Condition** (this text is used if):

- Is a Hive Mind

## Trigger Conditions

The event can only fire if:

- Target "thalassocracy country" exists
- **The source:**
  - Is the same as Target "thalassocracy country"
  - Country flag *"spawned_fleet"* is set
- **None of these:**
  - Has communications with The source
  - Country flag *"met_thalassocracy"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Establish Communications No Message: Event Target:Thalassocracy Country
- Set country flag *"met_thalassocracy"*

## Options (5)

1. What?!
2. You will regret this, \[thalassocracy_species.GetAdj\] scum.
3. Must it come to this, really?
4. You will not succeed.
5. A bold move, \[thalassocracy_species.GetAdj\]. Foolish, but bold.

## Option 1 of 5: What?!

Button text key: `pirate.155.a`

## Option 2 of 5: You will regret this, \[thalassocracy_species.GetAdj\] scum.

Button text key: `pirate.155.b`

### Shows if

The option is only shown if:

- **None of these:**
  - Is Pacifist
  - Is a Machine Empire
  - Is a Megacorp

## Option 3 of 5: Must it come to this, really?

Button text key: `pirate.155.pacifist`

### Shows if

The option is only shown if:

- Is Pacifist

## Option 4 of 5: You will not succeed.

Button text key: `pirate.155.machine`

### Shows if

The option is only shown if:

- Is a Machine Empire

## Option 5 of 5: A bold move, \[thalassocracy_species.GetAdj\]. Foolish, but bold.

Button text key: `pirate.155.corp`

### Shows if

The option is only shown if:

- Is a Megacorp

## Flags set by this event

`met_thalassocracy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
