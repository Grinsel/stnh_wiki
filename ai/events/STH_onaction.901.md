# Death of \[oldLeader.GetName\]

- **Type:** Event
- **ID:** `STH_onaction.901`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.901](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.901)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** Death of \[oldLeader.GetName\] (text key `STH_onaction.901.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderDeath` ([image](https://www.stnewhorizons.org/pictures/leaderDeath.webp))
- **Source file:** `STH_onaction_events.txt`

## Description

Captain \[oldLeader.GetName\] has passed away leaving the question of the captaincy of the \[USS_Defiant.GetName\] open.

After much infighting among \[oldLeader.GetHerHis\] crew, \[oldLeader.GetName\]'s favoured officer, \[defiant_leader.GetName\] has taken command.

## Trigger Conditions

The event can only fire if:

- Galaxy Size: Milky Way Galaxy (Mirror) 1400+ Star Systems 60+ Empires Mirror Universe Scenario A unique, scripted scenario: Experience the Mirror Universe alternative dimension, as played on a mirrored version of the original Milky Way Galaxy map. Your selected empire will automatically be converted into its mirror counterpart. OR Galaxy Size: Alpha/Beta Quadrant (Mirror) 850+ Star Systems 30+ Empires Mirror Universe Scenario A unique, scripted scenario: Experience the Mirror Universe alternative dimension, as played on a mirrored version of the smaller Alpha/Beta Quadrant map. Your selected empire will automatically be converted into its mirror counterpart. OR Galaxy Size: Lore Milky Way Galaxy (mirror) Approx 3K+ Lore Star Systems 95+ Empires Mirror Universe Scenario A unique, scripted scenario: Experience the Mirror Universe alternative dimension, as played on a mirrored version of the 3K lore map. Your selected empire will automatically be converted into its mirror counterpart. Dev Note: Unlike the other Mirror Maps, this map does not reverse the star's coordinates.
- FROM exists
- **FROM:**
  - Has trait **Defiant Captain**
- **For any owned ship where:**
  - Ship flag *"USS_Defiant"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Target "USS Defiant" exists
- **Then do:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"USS_Defiant"* is set
    - Remember this globally as target *"USS_Defiant"*
- **Clone a leader:**
  - **Target:** FROM
  - **Traits:**
- **The newly created leader:**
  - Remember this as target *"oldLeader"*
  - Recruitable: **no**
  - Lose trait: **Defiant Captain**
- **Create a new leader:**
  - Name:
  - Species: Event Target:OldLeader.Species
  - Class: Scientist
  - Skill:
  - **Traits:**
    - Trait: Defiant Captain
    - Trait: Legendary Admiral
- **The newly created leader:**
  - Remember this globally as target *"defiant_leader"*
  - Set leader flag *"sthero"*
- **Target "USS Defiant":**
  - **The fleet:**
    - Assign leader: Target "defiant leader"

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_onaction.901.a`

### Effects

- ***Behind the scenes:***
  - **Target "oldLeader":**
    - **Kill leader:**
      - Show Notification: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Flags set by this event

`sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
