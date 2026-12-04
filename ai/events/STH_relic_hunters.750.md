# Execution Phase Successful!

- **Type:** Event
- **ID:** `STH_relic_hunters.750`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.750](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.750)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Execution Phase Successful! (text key `STH_relic_hunters.750.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_stem_bolts` ([image](https://www.stnewhorizons.org/pictures/stem_bolts.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Through strength or cunning, the team has managed to loot a \[STH_relic_hunters_mark_country.GetVaultName\] holding the relics and wealth of the \[STH_relic_hunters_mark_country.GetName\]! They were able to escape the planet in the ensuing mayhem, and are now on their way back to the \[STH_relic_hunters_hiring_country.GetName\]. The team eagerly sifts through the loot they have gathered...

**Condition** (this text is used if):

- Set variable *"STH_relic_hunters_team"* = 1

## Description variant 2 of 2

\[Root.GetTeamDescription\] \[Root.GetTeamShip\] \[Root.GetTeamSupplies\]

Through stealth or guile, the team has managed to loot a \[STH_relic_hunters_mark_country.GetVaultName\] holding the relics and wealth of the \[STH_relic_hunters_mark_country.GetName\]! They were able to escape the planet without being detected, and are now on their way back to the \[STH_relic_hunters_hiring_country.GetName\]. The team eagerly sifts through the loot they have gathered...

**Condition** (this text is used if):

- Set variable *"STH_relic_hunters_team"* = 2

## Options (1)

1. Let's take a look!

## Option 1 of 1: Let's take a look!

Button text key: `STH_relic_hunters.750.takealook`

### Effects

- **If the following is true:**
  - Set variable *"STH_relic_hunters_team_appraisal"* = \[object Object\]
  - Set variable *"STH_relic_hunters_team_detection"* = \[object Object\]
- **Then do:**
  - Trigger event [STH_relic_hunters.751](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.751.md)
- **Otherwise, if:**
  - Set variable *"STH_relic_hunters_team_appraisal"* = \[object Object\]
  - Set variable *"STH_relic_hunters_team_detection"* = \[object Object\]
- **Then do:**
  - Trigger event [STH_relic_hunters.752](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.752.md)
- **Otherwise, if:**
  - Set variable *"STH_relic_hunters_team_appraisal"* = \[object Object\]
  - Set variable *"STH_relic_hunters_team_detection"* = \[object Object\]
- **Then do:**
  - Trigger event [STH_relic_hunters.753](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.753.md)
- **Otherwise, if:**
  - Set variable *"STH_relic_hunters_team_appraisal"* = \[object Object\]
  - Set variable *"STH_relic_hunters_team_detection"* = \[object Object\]
- **Then do:**
  - Trigger event [STH_relic_hunters.754](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.754.md)

Raw data (game script form) of the entries shown above as "[object Object]" (the wiki's readable view cannot display these values):

```text
if = {
    limit = {
        check_variable = {
            which = STH_relic_hunters_team_appraisal
            value < 100
        }
        check_variable = {
            which = STH_relic_hunters_team_detection
            value >= 100
        }
    }
    country_event = {
        id = STH_relic_hunters.751
    }
}
else_if = {
    limit = {
        check_variable = {
            which = STH_relic_hunters_team_appraisal
            value < 100
        }
        check_variable = {
            which = STH_relic_hunters_team_detection
            value < 100
        }
    }
    country_event = {
        id = STH_relic_hunters.752
    }
}
else_if = {
    limit = {
        check_variable = {
            which = STH_relic_hunters_team_appraisal
            value >= 100
        }
        check_variable = {
            which = STH_relic_hunters_team_detection
            value >= 100
        }
    }
    country_event = {
        id = STH_relic_hunters.753
    }
}
else_if = {
    limit = {
        check_variable = {
            which = STH_relic_hunters_team_appraisal
            value >= 100
        }
        check_variable = {
            which = STH_relic_hunters_team_detection
            value < 100
        }
    }
    country_event = {
        id = STH_relic_hunters.754
    }
}
```

### Triggers events

- [It's a fake!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.751.md) (`STH_relic_hunters.751`)
- [It's a fake!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.752.md) (`STH_relic_hunters.752`)
- [They are tracking us!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.753.md) (`STH_relic_hunters.753`)
- [Escape!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.754.md) (`STH_relic_hunters.754`)

## Triggered By (5)

Events that fire this event:

- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.740.md) (`STH_relic_hunters.740`) - via option 1 "Onwards!"
- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.742.md) (`STH_relic_hunters.742`) - via option 1 "Onwards!"
- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.744.md) (`STH_relic_hunters.744`) - via option 1 "Onwards!"
- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.746.md) (`STH_relic_hunters.746`) - via option 1 "Onwards!"
- [Success!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.748.md) (`STH_relic_hunters.748`) - via option 1 "Onwards!"

## Triggers (4)

Events this event fires:

- [It's a fake!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.751.md) (`STH_relic_hunters.751`) - from option 1
- [It's a fake!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.752.md) (`STH_relic_hunters.752`) - from option 1
- [They are tracking us!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.753.md) (`STH_relic_hunters.753`) - from option 1
- [Escape!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.754.md) (`STH_relic_hunters.754`) - from option 1

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`)
- depth 2: [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)
- depth 3: [They have set course for the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.703.md) (`STH_relic_hunters.703`)
- depth 4: [They have arrived near the borders of the \[STH_relic_hunters_mark_country.GetName\]...](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.705.md) (`STH_relic_hunters.705`)
- depth 5: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.712.md) (`STH_relic_hunters.712`)
- depth 6: [Attemted theft stopped!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.7000.md) (`STH_relic_hunters.7000`)
- depth 7: [Failure!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.756.md) (`STH_relic_hunters.756`)
- depth 8: [It's a fake!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.751.md) (`STH_relic_hunters.751`)
- depth 9: [Execution Phase Successful!](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.750.md) (`STH_relic_hunters.750`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
