# Broken Mirror

- **Type:** Event
- **ID:** `STH_mirror_invasion.11`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.11](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** Broken Mirror (text key `STH_mirror_invasion.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:mirror_universe_portal_system_1`
- **Picture:** `terran_ship_room` ([image](https://www.stnewhorizons.org/pictures/terran_ship_room.webp))
- **Source file:** `STH_mirror_invasion_events.txt`

## Description

Ah, \[Root.GetRulerTitle\] \[Root.Leader.GetName\]... My name is \[terran_empire_vanguard_leader.GetName\] and I come from the universe on the Other Side.

Let's get straight to the point. Your time in this world is short, so try not to make it even shorter by getting in my way.

You can leave this system now, and you have my word my fleet won't venture beyond the singularity's sphere of influence. Remaining will be considered a hostile act.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"fed_leader"*
- Set country flag *"terran_empire_vanguard_leader_met"*

## Options (4)

1. Why have you come here?
2. Can we not work together?
3. As long as you agree to stay in this system...
4. Return to your own universe. Now.

## Option 1 of 4: Why have you come here?

Button text key: `STH_mirror_invasion.11.a`

### Effects

- **Response text:** This is a scientific expedition! Surely you can empathise with that?
- *Dialog only - no gameplay effects*

## Option 2 of 4: Can we not work together?

Button text key: `STH_mirror_invasion.11.b`

### Effects

- **Response text:** Cooperation? Hah... perhaps in time. But for now you must earn our trust. Leave us to our scientific research in this system, and we may reach out to you when we judge the moment is right.
- *Dialog only - no gameplay effects*

## Option 3 of 4: As long as you agree to stay in this system...

Button text key: `STH_mirror_invasion.11.c`

### Effects

- **Response text:** Yes, on my honour. You will not regret this decision, \[Root.GetRulerTitle\].
- ***Behind the scenes:***
  - **Target "terran empire vanguard":**
    - **Set Faction Hostility:**
      - Become hostile towards no
  - Set country flag *"mirror_universe_appeased_vanguard"*

### Flags set

`mirror_universe_appeased_vanguard`

## Option 4 of 4: Return to your own universe. Now.

Button text key: `STH_mirror_invasion.11.d`

### Effects

- **Response text:** So it's conflict you seek, is it? Very well. Prepare to die.

## Triggered By (1)

Events that fire this event:

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.10.md) (`STH_mirror_invasion.10`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.10.md) (`STH_mirror_invasion.10`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.10.md) (`STH_mirror_invasion.10`)
- depth 1: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.11.md) (`STH_mirror_invasion.11`) <- **this event**

## Flags set by this event

`mirror_universe_appeased_vanguard`, `terran_empire_vanguard_leader_met`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
