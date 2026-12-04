# Unrest: Revolt on \[Root.Target.GetName\]!

- **Type:** Event
- **ID:** `unrest.4200`
- **Listed in:** [Events > unrest](https://www.stnewhorizons.org/ai/events/groups/unrest.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.4200](https://www.stnewhorizons.org/events.html?namespace=unrest&selectedEvent=unrest.4200)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `unrest` (faction: generic, category: misc, 13 events)
- **Title:** Unrest: Revolt on \[Root.Target.GetName\]! (text key `unrest.4200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root.target`
- **Picture:** `GFX_evt_surrender` ([image](https://www.stnewhorizons.org/pictures/surrender.webp))
- **Source file:** `unrest_events.txt`

## Description (10 variants)

The event text has 10 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 10

The populace on \[Target.GetName\] are rebelling! They have cast off our rule and now style themselves the \[rebel_empire.GetName\]. We can only hope this instability does not spread further...

**Condition** (this text is used if):

- **The owner:**
  - Is a regular empire
- **Not:** Target "new owner empire" exists
- **Not:** Has Situation Flag: Slave Revolt

## Description variant 2 of 10

\[Target.GetName\] has been seized by revanchist elements! They have cast off our rule and united with the \[new_owner_empire.GetName\].

**Condition** (this text is used if):

- **The owner:**
  - Is a regular empire
- Target "new owner empire" exists
- **Not:** Has Situation Flag: Slave Revolt

## Description variant 3 of 10

The unthinkable has happened. The slave population on \[Root.Target.GetName\] has united and risen in open, armed revolt against the local leadership. The situation escalated quickly, as rebel forces struck against and disabled several key targets simultaneously. Our forces have been routed and our last loyal subjects executed mercilessly by the slave rebels, who have now declared independence. It is a dark day in the history of \[Root.GetSpeciesName\]kind.

**Condition** (this text is used if):

- **The owner:**
  - Is a regular empire
- **Not:** Target "new owner empire" exists
- Has Situation Flag: Slave Revolt

## Description variant 4 of 10

The unthinkable has happened. The slave population on \[Root.Target.GetName\] has united and risen in open, armed revolt against the local leadership. The situation escalated quickly, as rebel forces struck against and disabled several key targets simultaneously. Our forces have been routed and our last loyal subjects executed mercilessly by the slave rebels, who have thrown themselves at the mercy of the \[new_owner_empire.GetName\]. It is a dark day in the history of \[Root.GetSpeciesName\]kind.

**Condition** (this text is used if):

- **The owner:**
  - Is a regular empire
- Target "new owner empire" exists
- Has Situation Flag: Slave Revolt

## Description variant 5 of 10

Deviant elements on \[Target.GetName\] have seized the \[Target.GetPlanetMoon\] from us! They have isolated their thoughts and formed a new, independent Hive Mind, which is now calling itself the \[rebel_empire.GetName\]. We can only hope this perversion does not spread further through our synapses...

**Condition** (this text is used if):

- **The owner:**
  - Is a Hive Mind
- **Not:** Target "new owner empire" exists
- **Target "rebel empire":**
  - Is a Hive Mind

## Description variant 6 of 10

Unaligned elements on \[Target.GetName\] have seized the \[Target.GetPlanetMoon\] from us! They have cast out our synapses and drones, and declared themselves the \[rebel_empire.GetName\]. We can only wonder at this dangerous display of independent thought.

**Condition** (this text is used if):

- **The owner:**
  - Is a Hive Mind
- **Not:** Target "new owner empire" exists
- **Target "rebel empire":**
  - Is not a Hive Mind

## Description variant 7 of 10

Unaligned elements on \[Target.GetName\] have seized the \[Target.GetPlanetMoon\] from us! They have isolated themselves from our thoughts and sought union with the \[new_owner_empire.GetName\].

**Condition** (this text is used if):

- **The owner:**
  - Is a Hive Mind
- Target "new owner empire" exists

## Description variant 8 of 10

Rebellious elements on \[Target.GetName\] have seized the \[Target.GetPlanetMoon\] from us! They have cast out our governance sub-processors and isolated themselves from our guiding signals, establishing instead a new AI, which calls itself the \[rebel_empire.GetName\]. We can only hope this perversion does not spread further through our processors...

**Condition** (this text is used if):

- **The owner:**
  - Is a Machine Empire
- **Not:** Target "new owner empire" exists
- **Target "rebel empire":**
  - Is a Machine Empire

## Description variant 9 of 10

Rebellious elements of the organic populace on \[Target.GetName\] have seized the \[Target.GetPlanetMoon\] from us! They have cast out our governance sub-processors and isolated themselves from our guiding signals, establishing a new entity which they call the \[rebel_empire.GetName\]. One can only wonder at this dangerous display of independent thought.

**Condition** (this text is used if):

- **The owner:**
  - Is a Machine Empire
- **Not:** Target "new owner empire" exists
- **Target "rebel empire":**
  - Is not a Machine Empire

## Description variant 10 of 10

Rebellious elements on \[Target.GetName\] have seized the \[Target.GetPlanetMoon\] from us! They have cast out our governance sub-processors and isolated themselves from our guiding signals, seeking union with the \[new_owner_empire.GetName\], an empire they claim to be more compatible with.

**Condition** (this text is used if):

- **The owner:**
  - Is a Machine Empire
- Target "new owner empire" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"revolt_situation"*
- **The owner:**
  - Remember this as target *"old_owner"*
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - *Log: "AI \[This.GetName\] suffered a rebellion on \[Root.Target.GetName\] in \[GetYear\]"*
  - **Otherwise:**
    - *Log: "Player \[This.GetName\] suffered a rebellion on \[Root.Target.GetName\] in \[GetYear\]"*
- **Target:**
  - **Random Owned Species:**
    - **Where:**
      - Species flag *"rebellion_species"* is set
      - *@root = true*
    - Remember this as target *"rebellion_species"*
- **If the following is true:**
  - **Not:** Target "rebellion species" exists
- **Then do:**
  - Deduce Planetary Separatism Species: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"revolt_joiner_empire\_"* is set
    - *@root = true*
    - Basic Eligibility For Separatism Joining Trigger: **yes**
  - Remember this as target *"new_owner_empire"*
- **Target:**
  - Remember this as target *"rebel_planet"*
  - **Create Rebels:**
    - Name:
    - Ethos:
    - Authority:
    - Civics:
    - Origin: Separatists
    - Species: Event Target:Rebellion Species
    - Flag:
    - **Effect:**
      - Set Country Type: Fail text
      - Remember this as target *"rebel_empire"*
      - **If the following is true:**
        - Has trait **Necrophage**
      - **Then do:**
        - Set Origin: Necrophage
      - **Otherwise, if:**
        - Has trait **Void Dweller**
      - **Then do:**
        - Set Origin: Void Dwellers
      - **Otherwise, if:**
        - Has trait **Cave Dweller**
      - **Then do:**
        - Set Origin: Subterranean
      - **Otherwise, if:**
        - **The root scope -> The owner:**
          - Has origin **Tree of Life**
        - Has trait **Hive-Minded**
      - **Then do:**
        - Set Origin: Tree of Life
      - **If the following is true:**
        - Has trait **Machine** OR Has trait **Hive-Minded**
        - **Not:** Has **Gestalt Consciousness** ethic
      - **Then do:**
        - Shift Ethic: Gestalt Consciousness
        - **Change government:** random
      - **Otherwise, if:**
        - **The root scope:**
          - Has Situation Flag: Slave Revolt
      - **Then do:**
        - Shift Ethic: Fanatic Egalitarian
      - **Otherwise:**
        - **The root scope:**
          - **Depending on:**
            - Trigger: Has Situation Flag
            - **Pacifist:**
              - **Target "rebel empire":**
                - Shift Ethic: Fanatic Pacifist
            - **Militarist:**
              - **Target "rebel empire":**
                - Shift Ethic: Fanatic Militarist
            - **Authoritarian:**
              - **Target "rebel empire":**
                - Shift Ethic: Fanatic Authoritarian
            - **Egalitarian:**
              - **Target "rebel empire":**
                - Shift Ethic: Fanatic Egalitarian
            - **Xenophile:**
              - **Target "rebel empire":**
                - Shift Ethic: Fanatic Xenophile
            - **Xenophobe:**
              - **Target "rebel empire":**
                - Shift Ethic: Fanatic Xenophobe
            - **Spiritualist:**
              - **Target "rebel empire":**
                - Shift Ethic: Fanatic Spiritualist
            - **Materialist:**
              - **Target "rebel empire":**
                - Shift Ethic: Fanatic Materialist
        - **Change government:**
          - Authority:
          - Civics:
      - **Create a new leader:**
        - Class: Random Ruler
        - Species: Owner Main Species
        - Name:
        - +5 Skill
        - **Effect:**
          - **Target "rebel empire":**
            - Assign leader: The previous scope
      - Establish Communications No Message: Root.Owner
      - **If the following is true:**
        - Target "new owner empire" exists
      - **Then do:**
        - Establish Communications No Message: Event Target:New Owner Empire
      - **Target "rebel planet":**
        - Transfer ownership to: Target "rebel empire"
        - **If the following is true:**
          - **The root scope:**
            - Has Situation Flag: Slave Revolt
        - **Then do:**
          - Apply modifier **"Free at Last"** for clear_on_owner_change: yes, 7200 days
        - **Otherwise:**
          - Apply modifier **"Free at Last"** for clear_on_owner_change: yes, 7200 days
        - **The star system:**
          - **If the following is true:**
            - starbase exists
          - **Then do:**
            - **Starbase:**
              - **If the following is true:**
                - Is owned by The root scope -> The owner
              - **Then do:**
                - Transfer ownership to: Target "rebel empire"
                - **If the following is true:**
                  - Has Starbase Size: Outpost
                - **Then do:**
                  - Set starbase size: **Starbase (Level I)**
                  - **Set starbase module:**
                    - +1 Slot
                    - Module: Shipyard
                  - **Set starbase module:**
                    - +2 Slot
                    - Module: Shipyard
                - **Otherwise, if:**
                  - **Not:** Has Starbase Module: Shipyard
                - **Then do:**
                  - **Set starbase module:**
                    - +1 Slot
                    - Module: Shipyard
                  - **Set starbase module:**
                    - +2 Slot
                    - Module: Shipyard
          - **Otherwise:**
            - **Create Starbase:**
              - Size: Starbase (Level I)
              - Module: Shipyard
              - Module: Shipyard
              - Owner: Event Target:Rebel Empire
          - **Add Claims:**
            - Who: Root.Owner
            - Show Notification: **no**
          - **Every System Planet:**
            - **Where:**
              - Is a colony
              - **Not:** Is the same as Target "rebel planet"
              - Is owned by The root scope -> The owner
            - Transfer ownership to: Target "rebel empire"
          - **Every Fleet In System:**
            - **Where:**
              - Is owned by The root scope -> The owner
            - Set Mia: Mia Return Home
      - **The root scope -> The owner:**
        - **For every owned planet:**
          - **Where:**
            - Has active modifier **Spreading Turbulence**
            - Planet Stability: fewer than 35
            - **Any one of:**
              - **Not:** starbase exists
              - **Starbase:**
                - Is owned by The root scope -> The owner
            - No ground combat
            - Has Orbital Bombardment: **no**
          - **If the following is true:**
            - The controller exists
            - **The controller:**
              - Is the same as The root scope -> The owner
          - **Then do:**
            - Remove modifier **"Spreading Turbulence"**
            - Transfer ownership to: Target "rebel empire"
            - **If the following is true:**
              - **The root scope:**
                - Has Situation Flag: Slave Revolt
            - **Then do:**
              - Apply modifier **"Free at Last"** for clear_on_owner_change: yes, 7200 days
            - **Otherwise:**
              - Apply modifier **"Free at Last"** for clear_on_owner_change: yes, 7200 days
            - **The star system:**
              - **If the following is true:**
                - starbase exists
              - **Then do:**
                - **Starbase:**
                  - Transfer ownership to: Target "rebel empire"
              - **Add Claims:**
                - Who: Root.Owner
                - Show Notification: **no**
              - **Every System Planet:**
                - **Where:**
                  - Is a colony
                  - **Not:** Is the same as Two scopes back
                  - Is owned by The root scope -> The owner
                - Transfer ownership to: Target "rebel empire"
              - **Every Fleet In System:**
                - **Where:**
                  - Is owned by The root scope -> The owner
                - Set Mia: Mia Return Home
      - **Every System Within Border:**
        - **Every Neighbor System:**
          - **Where:**
            - The owner exists
            - **The owner:**
              - Is the same as The root scope -> The owner
            - starbase exists
            - **None of these:**
              - **Starbase:**
                - **Any one of:**
                  - Is Starbase Type: Bastion
                  - **Not:** Is owned by The root scope -> The owner
              - **Any System Planet:**
                - Is a colony
          - **Starbase:**
            - Transfer ownership to: Target "rebel empire"
          - **Add Claims:**
            - Who: Root.Owner
            - Show Notification: **no**
          - **Every Fleet In System:**
            - **Where:**
              - Is owned by The root scope -> The owner
            - Set Mia: Mia Return Home
      - **Repeat while:**
        - **Where:**
          - **The root scope -> The owner:**
            - **For any system within borders where:**
              - starbase exists
              - **Starbase -> The owner:**
                - Is the same as Two scopes back
              - **Count Neighbor System:**
                - Count: at least 2
                - **Where:**
                  - Starbase -> The owner exists
                  - **Starbase -> The owner:**
                    - Is the same as Target "rebel empire"
              - **None of these:**
                - **Starbase:**
                  - Is Starbase Type: Bastion
                - **Any System Planet:**
                  - Is a colony
        - **The root scope -> The owner:**
          - **Every System Within Border:**
            - **Where:**
              - starbase exists
              - **Starbase -> The owner:**
                - Is the same as Two scopes back
              - **Count Neighbor System:**
                - Count: at least 2
                - **Where:**
                  - Starbase -> The owner exists
                  - **Starbase -> The owner:**
                    - Is the same as Target "rebel empire"
              - **None of these:**
                - **Starbase:**
                  - Is Starbase Type: Bastion
                - **Any System Planet:**
                  - Is a colony
            - **Starbase:**
              - Transfer ownership to: Target "rebel empire"
            - **Add Claims:**
              - Who: Root.Owner
              - Show Notification: **no**
            - **Every Fleet In System:**
              - **Where:**
                - Is owned by The root scope -> The owner
              - Set Mia: Mia Return Home
      - **If the following is true:**
        - Target "new owner empire" exists
      - **Then do:**
        - Set country flag *"silence_destroy_event"*
        - **Ruler:**
          - Remember this as target *"exiled_rebel"*
          - Exile leader as: exiled_rebel
        - **Every Owned Starbase:**
          - Transfer ownership to: Target "new owner empire"
        - **For every owned planet:**
          - Transfer ownership to: Target "new owner empire"
          - **If the following is true:**
            - **The root scope:**
              - Has Situation Flag: Slave Revolt
          - **Then do:**
            - Apply modifier **"Free at Last"** for clear_on_owner_change: yes, 7200 days
        - Trigger event [unrest.4220](https://www.stnewhorizons.org/ai/events/unrest.4220.md)
      - **Otherwise:**
        - Gain Minerals +15000, Energy Credits +15000, Food +15000, Supplies +10000, Alloys +10000, Rare Crystals +1000, Volatile Motes +1000, Exotic Gases +1000, Influence +1000, Unity +10000
        - +0.8 Create Fleet From Naval Cap

## Options (5)

1. This is an act of war.
2. We must abide by this.
3. Unfortunate.
4. This is an act of war.
5. We must abide by this.

## Option 1 of 5: This is an act of war.

Button text key: `unrest.4200.A`

### Shows if

The option is only shown if:

- **Not:** Target "new owner empire" exists

### Effects

- **Target "rebel empire":**
  - **Declare War:**
    - **Target:** root.owner
    - Attacker War Goal: Wg Independence
    - **Name:**
      - Key: NAME WAR OF REVOLT
      - Variable String: \[Root.Target.GetName\]

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- Mult: Value:Revolt Fleet Comparison Factor

## Option 2 of 5: We must abide by this.

Button text key: `unrest.4200.B`

**Tooltip:** *\[Target.GetName\] has broken away from our control. A truce is in effect.* (key `unrest.4200.default_tooltip`)

### Shows if

The option is only shown if:

- **Not:** Target "new owner empire" exists

### Effects

- ***Behind the scenes:***
  - **Target "rebel empire":**
    - **Set Truce:**
      - **Target:** root.owner
      - Type: Liberation
  - **The root scope -> The owner:**
    - **Set Truce:**
      - **Target:** event_target:rebel_empire
      - Type: Liberation

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x2)** if
  - **The owner:**
    - Is Pacifist
- **More likely (x10)** if
  - **The owner:**
    - Is at war
    - **For any relation where:**
      - Is at war with The previous scope
      - Relative power: \[{"who":"prev"},{"value":{"\>=":"superior"}},{"category":"fleet"}\]

## Option 3 of 5: Unfortunate.

Button text key: `UNFORTUNATE`

**Tooltip:** *\[Target.GetName\] has broken away from our control and joined the \[new_owner_empire.GetName\].* (key `unrest.4200.joiner_tooltip`)

### Shows if

The option is only shown if:

- Target "new owner empire" exists
- **The owner:**
  - Is at war with Target "new owner empire"

## Option 4 of 5: This is an act of war.

Button text key: `unrest.4200.A`

**Tooltip:** *\[Target.GetName\] has broken away from our control and joined the \[new_owner_empire.GetName\].* (key `unrest.4200.joiner_tooltip`)

### Shows if

The option is only shown if:

- Target "new owner empire" exists
- **None of the following:**
  - **The owner:**
    - Is at war with Target "new owner empire"

### Effects

- **Target "new owner empire":**
  - **Declare War:**
    - **Target:** root.owner
    - Attacker War Goal: Wg Humiliation
    - **Name:**
      - Key: NAME WAR OF REVOLT
      - Variable String: \[Root.Target.GetName\]

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if
  - **Count Potential War Participants:**
    - Attacker: Event Target:New Owner Empire
    - Defender: Root.Owner
    - Side: Event Target:New Owner Empire
    - **Where:**
      - Relative power: \[{"who":"root.owner"},{"value":{"\>=":"superior"}},{"category":"fleet"}\]
      - **Count Potential War Participants:**
        - Attacker: Event Target:New Owner Empire
        - Defender: Root.Owner
        - Side: Root.Owner
        - **Where:**
          - Relative power: \[{"who":"prev"},{"value":{"\>=":"equivalent"}},{"category":"fleet"}\]
        - `count = 0`
    - Count: more than 0
- **More likely (x1.5)** if
  - **The owner:**
    - Is Militarist
- **Less likely (x0.5)** if
  - **The owner:**
    - Is Pacifist

## Option 5 of 5: We must abide by this.

Button text key: `unrest.4200.B`

**Tooltip:** *\[Target.GetName\] has broken away from our control and joined the \[new_owner_empire.GetName\].* (key `unrest.4200.joiner_tooltip`)

### Shows if

The option is only shown if:

- Target "new owner empire" exists
- **None of the following:**
  - **The owner:**
    - Is at war with Target "new owner empire"

### Effects

- **The owner:**
  - **Set Truce:**
    - **Target:** event_target:new_owner_empire
    - Type: Liberation
  - ***Behind the scenes:***
    - **Target "new owner empire":**
      - **Set Truce:**
        - **Target:** prev
        - Type: Liberation

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if
  - **Count Potential War Participants:**
    - Attacker: Event Target:New Owner Empire
    - Defender: Root.Owner
    - Side: Event Target:New Owner Empire
    - **Where:**
      - Relative power: \[{"who":"root.owner"},{"value":{"\>=":"equivalent"}},{"category":"fleet"}\]
    - `count = 0`

## After Effects

Executed after the player has picked an option (whichever it is):

- **If the following is true:**
  - Scope is valid
- **Then do:**
  - ***Behind the scenes:***
    - Cleanup Separatism Situation: **yes**
    - Destroy Situation: This

## Triggers (1)

Events this event fires:

- [The Annexation of \[rebel_planet.GetName\]](https://www.stnewhorizons.org/ai/events/unrest.4220.md) (`unrest.4220`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Unrest: Revolt on \[Root.Target.GetName\]!](https://www.stnewhorizons.org/ai/events/unrest.4200.md) (`unrest.4200`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Unrest: Revolt on \[Root.Target.GetName\]!](https://www.stnewhorizons.org/ai/events/unrest.4200.md) (`unrest.4200`) <- **this event**
- depth 1: [The Annexation of \[rebel_planet.GetName\]](https://www.stnewhorizons.org/ai/events/unrest.4220.md) (`unrest.4220`)

## Flags set by this event

`silence_destroy_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
