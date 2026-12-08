# 查询人员配置信息

**接口地址**：`/znjz/ibp-service/api/alarm/contact/config`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：点击配置时调用，返回标段信息、是否能配置微信、已配置规则等

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| id |  | query | true | string | string |
| type |  | query | true | string | string |
| isContact |  | query | true | boolean | boolean |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultAlarmContactConfigVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 报警联系人配置信息VO | AlarmContactConfigVO | AlarmContactConfigVO |
| └─ personId | 人员ID（user对应DATAL_USER.id，worker对应PER_MAGE_WORKER.id） | string | string |
| └─ personName | 人员姓名 | string | string |
| └─ sourceType | 人员来源：user=系统用户, worker=作业人员 | string | string |
| └─ username | 登录账号（仅user类型有值） | string | string |
| └─ contactId | 联系人ID（已配置时返回，对应ALARM_CONTACT_PERSON.id） | integer(int64) | integer(int64) |
| └─ isContact | 是否已配置为报警联系人 | boolean | boolean |
| └─ canNotifyWechat | 是否可配置微信公众号推送（仅user类型可能为true，worker固定为false） | boolean | boolean |
| └─ sectionIds | 施工标段ID列表（逗号分隔） | string | string |
| └─ scopeTree | 接收范围树（项目→标段→构筑物→工点） | array | AlarmContactScopeTreeVO |
| │ └─ id | 节点ID | integer(int64) | integer(int64) |
| │ └─ name | 节点名称 | string | string |
| │ └─ type | 节点类型：project-项目, section-标段, building-构筑物, site-工点 | string | string |
| │ └─ isSelectable | 节点是否可选中：1-可选中, 0-不可选中 | integer(int32) | integer(int32) |
| │ └─ children | 子节点 | object | object |
| └─ rules | 已配置的推送规则列表（isContact=true时有值） | array | AlarmContactRuleVO |
| │ └─ id | 规则ID | integer(int64) | integer(int64) |
| │ └─ system | 系统简称 | string | string |
| │ └─ systemName | 系统名称 | string | string |
| │ └─ warningTypes | 告警类型，推荐单个值（如 GXYSYJ），兼容多个逗号分隔（如 GXYSYJ,XHYSYJ），空=该系统下全部类型 | string | string |
| │ └─ warningTypeNames | 告警类型中文描述列表（多值时多个元素） | array | string |
| │ └─ projectId | 项目ID，多个逗号分隔 | string | string |
| │ └─ projectName | 项目名称，多个逗号分隔 | string | string |
| │ └─ sectionId | 标段ID，多个逗号分隔 | string | string |
| │ └─ sectionName | 标段名称，多个逗号分隔 | string | string |
| │ └─ buildId | 构筑物ID，多个逗号分隔 | string | string |
| │ └─ buildName | 构筑物名称，多个逗号分隔 | string | string |
| │ └─ siteId | 工点ID，多个逗号分隔 | string | string |
| │ └─ siteName | 工点名称，多个逗号分隔 | string | string |
| │ └─ notifySms | 是否推送短信：1-推送，0-不推送 | integer(int32) | integer(int32) |
| │ └─ notifyWechat | 是否推送微信公众号：1-推送，0-不推送 | integer(int32) | integer(int32) |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ updateTime | 修改时间 | string(date-time) | string(date-time) |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 报警联系人配置信息VO
    "personId": "", // 人员ID（user对应DATAL_USER.id，worker对应PER_MAGE_WORKER.id）
    "personName": "", // 人员姓名
    "sourceType": "", // 人员来源：user=系统用户, worker=作业人员
    "username": "", // 登录账号（仅user类型有值）
    "contactId": 0, // 联系人ID（已配置时返回，对应ALARM_CONTACT_PERSON.id）
    "isContact": false, // 是否已配置为报警联系人
    "canNotifyWechat": false, // 是否可配置微信公众号推送（仅user类型可能为true，worker固定为false）
    "sectionIds": "", // 施工标段ID列表（逗号分隔）
    "scopeTree": [ // 接收范围树（项目→标段→构筑物→工点）
      {
        "id": 0, // 节点ID
        "name": "", // 节点名称
        "type": "", // 节点类型：project-项目, section-标段, building-构筑物, site-工点
        "isSelectable": 0, // 节点是否可选中：1-可选中, 0-不可选中
        "children": "" // 子节点
      }
    ],
    "rules": [ // 已配置的推送规则列表（isContact=true时有值）
      {
        "id": 0, // 规则ID
        "system": "", // 系统简称
        "systemName": "", // 系统名称
        "warningTypes": "", // 告警类型，推荐单个值（如 GXYSYJ），兼容多个逗号分隔（如 GXYSYJ,XHYSYJ），空=该系统下全部类型
        "warningTypeNames": [ // 告警类型中文描述列表（多值时多个元素）
          ""
        ],
        "projectId": "", // 项目ID，多个逗号分隔
        "projectName": "", // 项目名称，多个逗号分隔
        "sectionId": "", // 标段ID，多个逗号分隔
        "sectionName": "", // 标段名称，多个逗号分隔
        "buildId": "", // 构筑物ID，多个逗号分隔
        "buildName": "", // 构筑物名称，多个逗号分隔
        "siteId": "", // 工点ID，多个逗号分隔
        "siteName": "", // 工点名称，多个逗号分隔
        "notifySms": 0, // 是否推送短信：1-推送，0-不推送
        "notifyWechat": 0, // 是否推送微信公众号：1-推送，0-不推送
        "createTime": "", // 创建时间
        "updateTime": "" // 修改时间
      }
    ]
  }
}
```

[返回目录](<../目录.md#tag-报警联系人管理>)
