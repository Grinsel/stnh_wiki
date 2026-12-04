# Smuggled Out

- **Type:** Event
- **ID:** `bio.915`
- **Listed in:** [Events > bio](https://www.stnewhorizons.org/ai/events/groups/bio.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=bio&selectedEvent=bio.915](https://www.stnewhorizons.org/events.html?namespace=bio&selectedEvent=bio.915)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `bio` (faction: generic, category: misc, 5 events)
- **Title:** Smuggled Out (text key `bio.915.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.target.capital_scope`
- **Picture:** `GFX_evt_salute` ([image](https://www.stnewhorizons.org/pictures/salute.webp))
- **Source file:** `biogenesis_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

We successfully shipped out many of our targets, but the operation did not go without hitches and many ships filled with promising individuals were left behind.

**Condition** (this text is used if):

- Set variable *"smuggle_pops_amount"* = \[object Object\]
- **None of the following:**
  - **For any owned planet where:**
    - Planet class is **Class M-O (Temperate)**

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = smuggle_pops_amount
    value <= 4
}
```

## Description variant 2 of 4

We successfully shipped out many of our targets, but the operation did not go without hitches and many ships filled with promising individuals were left behind.

Such vast movements of population haven't gone unnoticed.

**Condition** (this text is used if):

- Set variable *"smuggle_pops_amount"* = \[object Object\]
- **None of the following:**
  - **For any owned planet where:**
    - Planet class is **Class M-O (Temperate)**

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = smuggle_pops_amount
    value > 4
}
```

## Description variant 3 of 4

We have successfully extracted many of our targets, they are already being sent off to the Lathe. But the operation did not go without hitches and many ships filled with promising individuals were left behind.

**Condition** (this text is used if):

- Set variable *"smuggle_pops_amount"* = \[object Object\]
- **For any owned planet where:**
  - Planet class is **Class M-O (Temperate)**

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = smuggle_pops_amount
    value <= 4
}
```

## Description variant 4 of 4

We have successfully extracted many of our targets, they are already being sent off to the Lathe. But the operation did not go without hitches and many ships filled with promising individuals were left behind.

Such vast movements of population haven't gone unnoticed.

**Condition** (this text is used if):

- Set variable *"smuggle_pops_amount"* = \[object Object\]
- **For any owned planet where:**
  - Planet class is **Class M-O (Temperate)**

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = smuggle_pops_amount
    value > 4
}
```

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Set Variable To Random Value:**
  - Which: Smuggle Pops Amount
  - `min = 1`
  - `max = 2`
- **The source -> Target:**
  - **If the following is true:**
    - Empire Size: at least 100
    - Empire Size: at most 499
  - **Then do:**
    - **The root scope:**
      - Set variable *"smuggle_pops_amount"* = 1
  - **Otherwise, if:**
    - Empire Size: at least 500
    - Empire Size: at most 999
  - **Then do:**
    - **The root scope:**
      - Set variable *"smuggle_pops_amount"* = 2
  - **Otherwise, if:**
    - Empire Size: at least 1000
  - **Then do:**
    - **The root scope:**
      - Set variable *"smuggle_pops_amount"* = 3
- **If the following is true:**
  - Has valid civic: **Bodysnatcher**
- **Then do:**
  - Set variable *"smuggle_pops_amount"* = 2

## Options (4)

1. We have done what we can.
2. Focus on freeing other \[Root.GetSpeciesNamePlural\].
3. We must get more out!
4. Leave no \[GetSpeciesName\] behind.

## Option 1 of 4: We have done what we can.

Button text key: `bio.915.a`

**Tooltip:** *Exfiltrate unattended Pops to appropriate worlds.* (key `bio.915.tt`)

### Effects

- ***Behind the scenes:***
  - **Repeat while:**
    - Count: Smuggle Pops Amount
    - **The source -> Target:**
      - **Random Owned Pop Group:**
        - **Where:**
          - Can Be Smuggled: **yes**
        - **Weights:**
          - `base = 5`
          - **Modifier:**
            - Is enslaved
            - `factor = 5`
          - **Modifier:**
            - Happiness: at most 0.3
            - `factor = 5`
          - **Modifier:**
            - Is Unemployed: **yes**
            - `factor = 2`
          - **Modifier:**
            - Is being purged
            - `factor = 100`
          - **Modifier:**
            - Is Elite Category: **yes**
            - `factor = 0.1`
        - **The root scope:**
          - **Pick a random owned planet:**
            - **Weights:**
              - `base = 1`
              - **Modifier:**
                - `add = 5`
                - **Habitability:**
                  - Who: Prevprev
                  - Value: more than 0.8
              - **Modifier:**
                - `add = 3`
                - **Habitability:**
                  - Who: Prevprev
                  - Value: more than 0.5
              - **Modifier:**
                - `add = 5`
                - Free housing: at least 10000
              - **Modifier:**
                - `factor = 0.1`
                - **Habitability:**
                  - Who: Prevprev
                  - Value: fewer than 0.3
              - **Modifier:**
                - `factor = 0.1`
                - Free housing: fewer than 1000
              - **Modifier:**
                - `add = 1000`
                - Planet class is **Class M-O (Temperate)**
            - Remember this as target *"target_planet"*
        - **Resettle Pop Group:**
          - $CURRENT$: This
          - planet: Event Target:Target Planet
          - +100 Amount
        - **If the following is true:**
          - **The species:**
            - Is the same species as The root scope
          - Is enslaved OR Is being purged
        - **Then do:**
          - **The root scope:**
            - Set country flag *"smugglers_of_hope_achievement"*

### Flags set

`smugglers_of_hope_achievement`

## Option 2 of 4: Focus on freeing other \[Root.GetSpeciesNamePlural\].

Button text key: `bio.915.b`

**Tooltip:** *Exfiltrate unattended Pops to appropriate worlds.* (key `bio.915.tt`)

### Shows if

The option is only shown if:

- **The source -> Target:**
  - **Count Owned Pop Amount:**
    - **Where:**
      - Is the same species as The root scope
    - Count: more than 100

### Effects

- ***Behind the scenes:***
  - **Repeat while:**
    - Count: Smuggle Pops Amount
    - **The source -> Target:**
      - **Random Owned Pop Group:**
        - **Where:**
          - Is the same species as The root scope
          - Can Be Smuggled: **yes**
        - **Weights:**
          - `base = 5`
          - **Modifier:**
            - Is enslaved
            - `factor = 5`
          - **Modifier:**
            - Happiness: at most 0.3
            - `factor = 5`
          - **Modifier:**
            - Is Unemployed: **yes**
            - `factor = 2`
          - **Modifier:**
            - Is being purged
            - `factor = 100`
          - **Modifier:**
            - Is the same species as The root scope -> The species
            - `factor = 1000`
          - **Modifier:**
            - Is Elite Category: **yes**
            - `factor = 0.1`
        - **The root scope:**
          - **Pick a random owned planet:**
            - **Weights:**
              - `base = 1`
              - **Modifier:**
                - `add = 5`
                - **Habitability:**
                  - Who: Prevprev
                  - Value: more than 0.8
              - **Modifier:**
                - `add = 3`
                - **Habitability:**
                  - Who: Prevprev
                  - Value: more than 0.5
              - **Modifier:**
                - `add = 5`
                - Free housing: at least 10000
              - **Modifier:**
                - `factor = 0.1`
                - **Habitability:**
                  - Who: Prevprev
                  - Value: fewer than 0.3
              - **Modifier:**
                - `factor = 0.1`
                - Free housing: fewer than 1000
              - **Modifier:**
                - `add = 1000`
                - Planet class is **Class M-O (Temperate)**
            - Remember this as target *"target_planet"*
        - **Resettle Pop Group:**
          - $CURRENT$: This
          - planet: Event Target:Target Planet
          - +100 Amount
        - **If the following is true:**
          - Is enslaved OR Is being purged
        - **Then do:**
          - **The root scope:**
            - Set country flag *"smugglers_of_hope_achievement"*

### Flags set

`smugglers_of_hope_achievement`

## Option 3 of 4: We must get more out!

Button text key: `bio.915.c`

**Tooltip:** *Exfiltrate unattended Pops to appropriate worlds. If the \[From.Target.GetName\] weren't aware of us before, they certainly are now.* (key `bio.915.asset.tt`)

### Shows if

The option is only shown if:

- **The source:**
  - Has Espionage Asset Government: **yes**

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - The Asset we have assigned to this Operation enables us to take this course of action.
- ***Behind the scenes:***
  - **Multiply Variable:**
    - Which: Smuggle Pops Amount
    - `value = 2`
  - **Repeat while:**
    - Count: Smuggle Pops Amount
    - **The source -> Target:**
      - **Random Owned Pop Group:**
        - **Where:**
          - Can Be Smuggled: **yes**
        - **Weights:**
          - `base = 5`
          - **Modifier:**
            - Is enslaved
            - `factor = 5`
          - **Modifier:**
            - Happiness: at most 0.3
            - `factor = 5`
          - **Modifier:**
            - Is Unemployed: **yes**
            - `factor = 2`
          - **Modifier:**
            - Is being purged
            - `factor = 100`
          - **Modifier:**
            - Is Elite Category: **yes**
            - `factor = 0.1`
        - **The root scope:**
          - **Pick a random owned planet:**
            - **Weights:**
              - `base = 1`
              - **Modifier:**
                - `add = 5`
                - **Habitability:**
                  - Who: Prevprev
                  - Value: more than 0.8
              - **Modifier:**
                - `add = 3`
                - **Habitability:**
                  - Who: Prevprev
                  - Value: more than 0.5
              - **Modifier:**
                - `add = 5`
                - Free housing: at least 10000
              - **Modifier:**
                - `factor = 0.1`
                - **Habitability:**
                  - Who: Prevprev
                  - Value: fewer than 0.3
              - **Modifier:**
                - `factor = 0.1`
                - Free housing: fewer than 1000
              - **Modifier:**
                - `add = 1000`
                - Planet class is **Class M-O (Temperate)**
            - Remember this as target *"target_planet"*
        - **Resettle Pop Group:**
          - $CURRENT$: This
          - planet: Event Target:Target Planet
          - +100 Amount
        - **If the following is true:**
          - **The species:**
            - Is the same species as The root scope
          - Is enslaved OR Is being purged
        - **Then do:**
          - **The root scope:**
            - Set country flag *"smugglers_of_hope_achievement"*
- **The source:**
  - Destroy Espionage Asset Government: **yes**

### Flags set

`smugglers_of_hope_achievement`

## Option 4 of 4: Leave no \[GetSpeciesName\] behind.

Button text key: `bio.915.d`

**Tooltip:** *Exfiltrate unattended Pops to appropriate worlds. If the \[From.Target.GetName\] weren't aware of us before, they certainly are now.* (key `bio.915.asset.tt`)

### Shows if

The option is only shown if:

- **The source -> Target:**
  - **Count Owned Pop Amount:**
    - **Where:**
      - Is the same species as The root scope
    - Count: more than 100
- **The source:**
  - Has Espionage Asset Government: **yes**

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - The Asset we have assigned to this Operation enables us to take this course of action.
- ***Behind the scenes:***
  - **Multiply Variable:**
    - Which: Smuggle Pops Amount
    - `value = 2`
  - **Repeat while:**
    - Count: Smuggle Pops Amount
    - **The source -> Target:**
      - **Random Owned Pop Group:**
        - **Where:**
          - Can Be Smuggled: **yes**
          - Is the same species as The root scope
        - **Weights:**
          - `base = 5`
          - **Modifier:**
            - Is enslaved
            - `factor = 5`
          - **Modifier:**
            - Happiness: at most 0.3
            - `factor = 5`
          - **Modifier:**
            - Is Unemployed: **yes**
            - `factor = 2`
          - **Modifier:**
            - Is being purged
            - `factor = 100`
          - **Modifier:**
            - Is the same species as The root scope -> The species
            - `factor = 1000`
          - **Modifier:**
            - Is Elite Category: **yes**
            - `factor = 0.1`
        - **The root scope:**
          - **Pick a random owned planet:**
            - **Weights:**
              - `base = 1`
              - **Modifier:**
                - `add = 5`
                - **Habitability:**
                  - Who: Prevprev
                  - Value: more than 0.8
              - **Modifier:**
                - `add = 3`
                - **Habitability:**
                  - Who: Prevprev
                  - Value: more than 0.5
              - **Modifier:**
                - `add = 5`
                - Free housing: at least 10000
              - **Modifier:**
                - `factor = 0.1`
                - **Habitability:**
                  - Who: Prevprev
                  - Value: fewer than 0.3
              - **Modifier:**
                - `factor = 0.1`
                - Free housing: fewer than 1000
              - **Modifier:**
                - `add = 1000`
                - Planet class is **Class M-O (Temperate)**
            - Remember this as target *"target_planet"*
        - **Resettle Pop Group:**
          - $CURRENT$: This
          - planet: Event Target:Target Planet
          - +100 Amount
        - **If the following is true:**
          - Is enslaved OR Is being purged
        - **Then do:**
          - **The root scope:**
            - Set country flag *"smugglers_of_hope_achievement"*
- **The source:**
  - Destroy Espionage Asset Government: **yes**

### Flags set

`smugglers_of_hope_achievement`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The owner:**
    - **If the following is true:**
      - **Not:** Country flag *"operation_complete_smuggle_pops_prepare_invasion"* is set
    - **Then do:**
      - Set variable *"tinker_tailor_soldier_blorg_achievement_count"* = 1
      - Set country flag *"operation_complete_smuggle_pops_prepare_invasion"*
  - **If the following is true:**
    - Set variable *"smuggle_pops_amount"* = \[object Object\]
  - **Then do:**
    - **The source -> Target:**
      - **Create Message:**
        - Type: MESSAGE POPS SMUGGLED
        - Localization: The duplicitous $COUNTRY|Y$ have infiltrated our borders and abducted our people!
        - `days = 30`
        - **Target:** root.capital_scope
        - **Variable:**
          - Type: Name
          - Localization: COUNTRY
          - Scope: Root
      - Apply opinion modifier *"opinion_smuggled_pops"* towards The root scope
- **The source -> Spynetwork:**
  - **Add Spy Network Level On Success Effect:**
    - -50 VALUE
- Destroy Espionage Operation: From

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
hidden_effect = {
    owner = {
        if = {
            limit = {
                NOT = {
                    has_country_flag = operation_complete_smuggle_pops_prepare_invasion
                }
            }
            change_variable = {
                which = tinker_tailor_soldier_blorg_achievement_count
                value = 1
            }
            set_country_flag = operation_complete_smuggle_pops_prepare_invasion
        }
    }
    if = {
        limit = {
            check_variable = {
                which = smuggle_pops_amount
                value > 4
            }
        }
        from.target = {
            create_message = {
                type = MESSAGE_POPS_SMUGGLED
                localization = MESSAGE_POPS_SMUGGLED_DESC
                days = 30
                target = root.capital_scope
                variable = {
                    type = name
                    localization = COUNTRY
                    scope = root
                }
            }
            add_opinion_modifier = {
                who = root
                modifier = opinion_smuggled_pops
            }
        }
    }
}
```

## Flags set by this event

`operation_complete_smuggle_pops_prepare_invasion`, `smugglers_of_hope_achievement`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
