# Select a group of specialists

- **Type:** Event
- **ID:** `STH_relic_hunters.701`
- **Listed in:** [Events > STH_relic_hunters](https://www.stnewhorizons.org/ai/events/groups/sth-relic-hunters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.701](https://www.stnewhorizons.org/events.html?namespace=STH_relic_hunters&selectedEvent=STH_relic_hunters.701)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relic_hunters` (faction: generic, category: misc, 146 events)
- **Title:** Select a group of specialists (text key `STH_relic_hunters.701.title`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_smugglers_in_bar` ([image](https://www.stnewhorizons.org/pictures/smugglers_in_bar.webp))
- **Source file:** `STH_relic_hunters_mechanics.txt`

## Description

Now that we have decided to take the cultural riches of the \[STH_relic_hunters_mark_country.GetName\], we must find persons of an adventurous and amoral nature that are willing to take the job. We have made contact with several groups, each with their own specialties:

## Options (10)

1. Mercenaries.
2. Infiltrators.
3. Nausicaan Pirates.
4. Orion Raiders.
5. Klingon Warriors.
6. Breen Operatives.
7. Ferengi Negotiators.
8. Yridian Hackers.
9. Human Adventurers.
10. Perhaps another time...

## Option 1 of 10: Mercenaries.

Button text key: `STH_relic_hunters.701.mercenaries`

**Tooltip:** *Mercenaries are good at brute force assaults and have a ship that is outfitted for quick skirmishes. They are likely to breach the vault and recover loot, but may not be careful in what they take. They are not as good at infiltration and are likely to rat us out if they are paid more than what we pay them for the job.* (key `STH_relic_hunters.701.mercenaries_desc`)

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_team"* = 1
  - Set variable *"STH_relic_hunters_team_appraisal"* = 5
  - Set variable *"STH_relic_hunters_team_detection"* = 5
- Trigger event [STH_relic_hunters.702](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md)

### Triggers events

- [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)

## Option 2 of 10: Infiltrators.

Button text key: `STH_relic_hunters.701.inflitrators`

**Tooltip:** *Infiltrators are good at stealthy incursions and have a ship that is outfitted for discrete insertions. They are more likely to remain undetected and determine genuine relics from fakes. They are not as good at brute force assaults and are unlikely to retrive heavily guarded relics.* (key `STH_relic_hunters.701.inflitrators_desc`)

### Effects

- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_team"* = 2
  - Set variable *"STH_relic_hunters_team_appraisal"* = 5
  - Set variable *"STH_relic_hunters_team_detection"* = 5
- Trigger event [STH_relic_hunters.702](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md)

### Triggers events

- [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)

## Option 3 of 10: Nausicaan Pirates.

Button text key: `STH_relic_hunters.701.piratespecialists`

**Tooltip:** *Nausicaans are brutal pirates and raiders. They will win most skirmishes and situations requiring brute force. They are not very subtle or imaginative, however, and our involvement is more likely to be discovered. (Specialist Mercenaries)* (key `STH_relic_hunters.701.piratespecialists_desc`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 25

### Shows if

The option is only shown if:

- **Any one of:**
  - Species class is **Humanoid**
  - **For any country where:**
    - **Any Owned Species:**
      - Species class is **Humanoid**
      - **Has Citizenship Type:**
        - Empire: Prev
        - Type: Full Citizenship
    - **Any one of:**
      - Has communications with Target "STH relic hunters hiring country"
      - **The capital planet:**
        - Has Observation Outpost: **yes**
        - **Observation Outpost Owner:**
          - Is the same empire as Target "STH relic hunters hiring country"

### Effects

- Small Fixed Latinum Cost: **yes**
- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_team"* = 1
  - Set variable *"STH_relic_hunters_team_appraisal"* = 5
  - Set variable *"STH_relic_hunters_team_detection"* = 15
  - Set country flag *"STH_relic_hunters_team_specialists_nausicaan"*
  - Set country flag *"STH_relic_hunters_team_specialists"*
- Trigger event [STH_relic_hunters.702](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md)

### Triggers events

- [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)

### Flags set

`STH_relic_hunters_team_specialists`, `STH_relic_hunters_team_specialists_nausicaan`

## Option 4 of 10: Orion Raiders.

Button text key: `STH_relic_hunters.701.raiderspecialists`

**Tooltip:** *Members of the Orion Syndicate are ruthless smugglers and assassins. The team will have the support of any local Syndicate branches in any operations. However, the Syndicate will not tolerate any actions against itself or its allies. (Specialist Mercenaries)* (key `STH_relic_hunters.701.raiderspecialists_desc`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 25
- **Target "STH relic hunters mark country":**
  - **Any one of:**
    - **Not:** Species class is **Humanoid**
    - **All of:**
      - Target "STH relic hunters orion syndicate country" exists
      - **None of these:**
        - Is the same empire as Target "STH relic hunters orion syndicate country"
        - Is In Federation With: Event Target:STH Relic Hunters Orion Syndicate Country
        - Has Defensive Pact: Event Target:STH Relic Hunters Orion Syndicate Country
        - Is Overlord To: Event Target:STH Relic Hunters Orion Syndicate Country
        - **Target "STH relic hunters orion syndicate country":**
          - Is Overlord To: Event Target:STH Relic Hunters Mark Country

### Shows if

The option is only shown if:

- **Any one of:**
  - Species class is **Humanoid**
  - **For any country where:**
    - **Any Owned Species:**
      - Species class is **Humanoid**
      - **Has Citizenship Type:**
        - Empire: Prev
        - Type: Full Citizenship
    - **Any one of:**
      - Has communications with Target "STH relic hunters hiring country"
      - **The capital planet:**
        - Has Observation Outpost: **yes**
        - **Observation Outpost Owner:**
          - Is the same empire as Target "STH relic hunters hiring country"

### Effects

- Small Fixed Latinum Cost: **yes**
- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_team"* = 1
  - Set variable *"STH_relic_hunters_team_appraisal"* = 10
  - Set variable *"STH_relic_hunters_team_detection"* = 5
  - Set country flag *"STH_relic_hunters_team_specialists_orion"*
  - Set country flag *"STH_relic_hunters_team_specialists"*
- Trigger event [STH_relic_hunters.702](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md)

### Triggers events

- [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)

### Flags set

`STH_relic_hunters_team_specialists`, `STH_relic_hunters_team_specialists_orion`

## Option 5 of 10: Klingon Warriors.

Button text key: `STH_relic_hunters.701.warriorspecialists`

**Tooltip:** *Klingons are honorable warriors and fighters. They will win most melee engagements and situations requiring brute force. They are not very subtle, however, and our involvement is more likely to be discovered. (Specialist Mercenaries)* (key `STH_relic_hunters.701.warriorspecialists_desc`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 25

### Shows if

The option is only shown if:

- **Any one of:**
  - Species class is **Humanoid**
  - **For any country where:**
    - **Any Owned Species:**
      - Species class is **Humanoid**
      - **Has Citizenship Type:**
        - Empire: Prev
        - Type: Full Citizenship
    - **Any one of:**
      - Has communications with Target "STH relic hunters hiring country"
      - **The capital planet:**
        - Has Observation Outpost: **yes**
        - **Observation Outpost Owner:**
          - Is the same empire as Target "STH relic hunters hiring country"

### Effects

- Small Fixed Latinum Cost: **yes**
- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_team"* = 1
  - Set variable *"STH_relic_hunters_team_appraisal"* = 10
  - Set variable *"STH_relic_hunters_team_detection"* = 10
  - Set country flag *"STH_relic_hunters_team_specialists_klingon"*
  - Set country flag *"STH_relic_hunters_team_specialists"*
- Trigger event [STH_relic_hunters.702](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md)

### Triggers events

- [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)

### Flags set

`STH_relic_hunters_team_specialists`, `STH_relic_hunters_team_specialists_klingon`

## Option 6 of 10: Breen Operatives.

Button text key: `STH_relic_hunters.701.covertspecialists`

**Tooltip:** *Breen are mysterious fighters and covert agents. They are more resillient than other infiltration groups. (Specialist Infiltrators)* (key `STH_relic_hunters.701.covertspecialists_desc`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 25

### Shows if

The option is only shown if:

- **Any one of:**
  - Species class is **Humanoid**
  - **For any country where:**
    - **Any Owned Species:**
      - Species class is **Humanoid**
      - **Has Citizenship Type:**
        - Empire: Prev
        - Type: Full Citizenship
    - **Any one of:**
      - Has communications with Target "STH relic hunters hiring country"
      - **The capital planet:**
        - Has Observation Outpost: **yes**
        - **Observation Outpost Owner:**
          - Is the same empire as Target "STH relic hunters hiring country"

### Effects

- Small Fixed Latinum Cost: **yes**
- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_team"* = 2
  - Set variable *"STH_relic_hunters_team_appraisal"* = 25
  - Set variable *"STH_relic_hunters_team_detection"* = 5
  - Set country flag *"STH_relic_hunters_team_specialists_breen"*
  - Set country flag *"STH_relic_hunters_team_specialists"*
- Trigger event [STH_relic_hunters.702](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md)

### Triggers events

- [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)

### Flags set

`STH_relic_hunters_team_specialists`, `STH_relic_hunters_team_specialists_breen`

## Option 7 of 10: Ferengi Negotiators.

Button text key: `STH_relic_hunters.701.aquisitionsspecialists`

**Tooltip:** *Ferengi are excellent negotiators and businessmen. Any bribes they attempt will almost always succeed. They are greedy, however, and may find ways of keeping some of the loot. They are also cowards, and will not do well in combat situations.(Specialist Infiltrators)* (key `STH_relic_hunters.701.aquisitionsspecialists_desc`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 25

### Shows if

The option is only shown if:

- **Any one of:**
  - Species class is **Humanoid**
  - **For any country where:**
    - **Any Owned Species:**
      - Species class is **Humanoid**
      - **Has Citizenship Type:**
        - Empire: Prev
        - Type: Full Citizenship
    - Has communications with Target "STH relic hunters hiring country"

### Effects

- Small Fixed Latinum Cost: **yes**
- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_team"* = 2
  - Set variable *"STH_relic_hunters_team_appraisal"* = 35
  - Set variable *"STH_relic_hunters_team_detection"* = 15
  - Set country flag *"STH_relic_hunters_team_specialists_ferengi"*
  - Set country flag *"STH_relic_hunters_team_specialists"*
  - Set country flag *"STH_relic_hunters_team_bribes"*
- Trigger event [STH_relic_hunters.702](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md)

### Triggers events

- [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)

### Flags set

`STH_relic_hunters_team_bribes`, `STH_relic_hunters_team_specialists`, `STH_relic_hunters_team_specialists_ferengi`

## Option 8 of 10: Yridian Hackers.

Button text key: `STH_relic_hunters.701.informationspecialists`

**Tooltip:** *Yridians are excellent spies and information brokers. They are more likely to find secret information or caches. They expect to be paid well, however, and may find ways of keeping some of the loot if they feel underpaid. (Specialist Infiltrators)* (key `STH_relic_hunters.701.informationspecialists_desc`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 25

### Shows if

The option is only shown if:

- **Any one of:**
  - Species class is **Humanoid**
  - **For any country where:**
    - **Any Owned Species:**
      - Species class is **Humanoid**
      - **Has Citizenship Type:**
        - Empire: Prev
        - Type: Full Citizenship
    - **Any one of:**
      - Has communications with Target "STH relic hunters hiring country"
      - **The capital planet:**
        - Has Observation Outpost: **yes**
        - **Observation Outpost Owner:**
          - Is the same empire as Target "STH relic hunters hiring country"

### Effects

- Small Fixed Latinum Cost: **yes**
- ***Behind the scenes:***
  - Set variable *"STH_relic_hunters_team"* = 2
  - Set variable *"STH_relic_hunters_team_appraisal"* = 25
  - Set variable *"STH_relic_hunters_team_detection"* = 5
  - Set country flag *"STH_relic_hunters_team_specialists_yridian"*
  - Set country flag *"STH_relic_hunters_team_specialists"*
- Trigger event [STH_relic_hunters.702](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md)

### Triggers events

- [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)

### Flags set

`STH_relic_hunters_team_specialists`, `STH_relic_hunters_team_specialists_yridian`

## Option 9 of 10: Human Adventurers.

Button text key: `STH_relic_hunters.701.wildcardspecialists`

**Tooltip:** *Humans are very diverse and resourceful. Their talents are widely varied: one group may be excellent fighters and scrappers, others may be good at stealth and deception. The specific talents of this particular group are unknown, other than that they usually get the job done. (Specialists with randomized stats, usually better than average)* (key `STH_relic_hunters.701.wildcardspecialists_desc`)

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 25

### Shows if

The option is only shown if:

- **Any one of:**
  - Species class is **Humanoid**
  - **For any country where:**
    - **Any Owned Species:**
      - Species class is **Humanoid**
      - **Has Citizenship Type:**
        - Empire: Prev
        - Type: Full Citizenship
    - **Any one of:**
      - Has communications with Target "STH relic hunters hiring country"
      - **The capital planet:**
        - Has Observation Outpost: **yes**
        - **Observation Outpost Owner:**
          - Is the same empire as Target "STH relic hunters hiring country"

### Effects

- Small Fixed Latinum Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **5:**
      - Set variable *"STH_relic_hunters_team"* = 1
      - Set variable *"STH_relic_hunters_team_appraisal"* = 30
      - Set variable *"STH_relic_hunters_team_detection"* = 10
    - **20:**
      - Set variable *"STH_relic_hunters_team"* = 1
      - Set variable *"STH_relic_hunters_team_appraisal"* = 20
      - Set variable *"STH_relic_hunters_team_detection"* = 15
    - **20:**
      - Set variable *"STH_relic_hunters_team"* = 1
      - Set variable *"STH_relic_hunters_team_appraisal"* = 10
      - Set variable *"STH_relic_hunters_team_detection"* = 10
    - **5:**
      - Set variable *"STH_relic_hunters_team"* = 1
      - Set variable *"STH_relic_hunters_team_appraisal"* = 5
      - Set variable *"STH_relic_hunters_team_detection"* = 30
    - **5:**
      - Set variable *"STH_relic_hunters_team"* = 2
      - Set variable *"STH_relic_hunters_team_appraisal"* = 30
      - Set variable *"STH_relic_hunters_team_detection"* = 5
    - **20:**
      - Set variable *"STH_relic_hunters_team"* = 2
      - Set variable *"STH_relic_hunters_team_appraisal"* = 10
      - Set variable *"STH_relic_hunters_team_detection"* = 10
    - **20:**
      - Set variable *"STH_relic_hunters_team"* = 2
      - Set variable *"STH_relic_hunters_team_appraisal"* = 15
      - Set variable *"STH_relic_hunters_team_detection"* = 5
    - **5:**
      - Set variable *"STH_relic_hunters_team"* = 2
      - Set variable *"STH_relic_hunters_team_appraisal"* = 5
      - Set variable *"STH_relic_hunters_team_detection"* = 20
  - Set country flag *"STH_relic_hunters_team_specialists_human"*
  - Set country flag *"STH_relic_hunters_team_specialists"*
- Trigger event [STH_relic_hunters.702](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md)

### Triggers events

- [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`)

### Flags set

`STH_relic_hunters_team_specialists`, `STH_relic_hunters_team_specialists_human`

## Option 10 of 10: Perhaps another time...

Button text key: `STH_relic_hunters.700.nope`

### Effects

- Gain Latinum +5

## Triggered By (1)

Events that fire this event:

- [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`) - via option 1 "\[STH_relic_hunters_mark_country_1.GetName\].", option 2 "\[STH_relic_hunters_mark_country_2.GetName\].", option 3 "\[STH_relic_hunters_mark_country_3.GetName\].", option 4 "\[STH_relic_hunters_mark_country_4.GetName\].", option 5 "\[STH_relic_hunters_mark_country_5.GetName\]."

## Triggers (1)

Events this event fires:

- [Select an Amount of Support](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.702.md) (`STH_relic_hunters.702`) - from option 1, option 2, option 3, option 4, option 5, option 6, option 7, option 8, option 9

## Event Chain

Part of a chain of 62 events linked by triggering. Chain start: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Select an Empire](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.700.md) (`STH_relic_hunters.700`)
- depth 1: [Select a group of specialists](https://www.stnewhorizons.org/ai/events/STH_relic_hunters.701.md) (`STH_relic_hunters.701`) <- **this event**

## Flags set by this event

`STH_relic_hunters_team_bribes`, `STH_relic_hunters_team_specialists`, `STH_relic_hunters_team_specialists_breen`, `STH_relic_hunters_team_specialists_ferengi`, `STH_relic_hunters_team_specialists_human`, `STH_relic_hunters_team_specialists_klingon`, `STH_relic_hunters_team_specialists_nausicaan`, `STH_relic_hunters_team_specialists_orion`, `STH_relic_hunters_team_specialists_yridian`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
