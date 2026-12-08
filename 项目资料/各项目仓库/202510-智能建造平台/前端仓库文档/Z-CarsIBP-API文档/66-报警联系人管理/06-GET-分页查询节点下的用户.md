# 分页查询节点下的用户

**接口地址**：`/znjz/ibp-service/api/alarm/contact/tree/users`

**请求方式**：`GET`

**请求数据类型**：`application/x-www-form-urlencoded`

**响应数据类型**：`*/*`

**接口描述**：懒加载：点击组织/部门节点时分页查询该节点下的用户，标记是否已配置为报警联系人

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| nodeId |  | query | true | integer(int64) | integer(int64) |
| nodeType |  | query | true | string | string |
| pageNum |  | query | false | integer(int32) | integer(int32) |
| pageSize |  | query | false | integer(int32) | integer(int32) |
| keyword |  | query | false | string | string |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultAlarmContactTreeVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultAlarmContactTreeVO | PageResultAlarmContactTreeVO |
| └─ records | 数据列表 | array | AlarmContactTreeVO |
| │ └─ id | 节点ID | integer(int64) | integer(int64) |
| │ └─ name | 节点名称 | string | string |
| │ └─ type | 节点类型：organization-组织机构, department-部门, user-用户, worker-施工人员 | string | string |
| │ └─ grade | 组织机构等级（仅organization类型有值，26代表施工标段） | string | string |
| │ └─ children | 子节点 | object | object |
| │ └─ personId | 用户ID（仅user类型有值，对应DATAL_USER.id） | string | string |
| │ └─ username | 登录账号（仅user类型有值） | string | string |
| │ └─ isContact | 是否已配置为报警联系人（仅user类型有值） | boolean | boolean |
| │ └─ contactId | 联系人记录ID（isContact=true时有值） | integer(int64) | integer(int64) |
| │ └─ sectionIds | 施工标段ID（逗号分隔，仅user类型有值） | string | string |
| │ └─ sectionNames | 施工标段名称（逗号分隔，仅user类型有值） | string | string |
| │ └─ rules | 已配置的推送规则列表（isContact=true时有值） | array | AlarmContactRuleVO |
| │ │ └─ id | 规则ID | integer(int64) | integer(int64) |
| │ │ └─ system | 系统简称 | string | string |
| │ │ └─ systemName | 系统名称 | string | string |
| │ │ └─ warningTypes | 告警类型，推荐单个值（如 GXYSYJ），兼容多个逗号分隔（如 GXYSYJ,XHYSYJ），空=该系统下全部类型 | string | string |
| │ │ └─ warningTypeNames | 告警类型中文描述列表（多值时多个元素） | array | string |
| │ │ └─ projectId | 项目ID，多个逗号分隔 | string | string |
| │ │ └─ projectName | 项目名称，多个逗号分隔 | string | string |
| │ │ └─ sectionId | 标段ID，多个逗号分隔 | string | string |
| │ │ └─ sectionName | 标段名称，多个逗号分隔 | string | string |
| │ │ └─ buildId | 构筑物ID，多个逗号分隔 | string | string |
| │ │ └─ buildName | 构筑物名称，多个逗号分隔 | string | string |
| │ │ └─ siteId | 工点ID，多个逗号分隔 | string | string |
| │ │ └─ siteName | 工点名称，多个逗号分隔 | string | string |
| │ │ └─ notifySms | 是否推送短信：1-推送，0-不推送 | integer(int32) | integer(int32) |
| │ │ └─ notifyWechat | 是否推送微信公众号：1-推送，0-不推送 | integer(int32) | integer(int32) |
| │ │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ │ └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| └─ total | 总记录数 | integer(int64) | integer(int64) |
| └─ pageNum | 当前页码 | integer(int64) | integer(int64) |
| └─ pageSize | 每页数量 | integer(int64) | integer(int64) |
| └─ totalPages | 总页数 | integer(int64) | integer(int64) |
| └─ hasPrevious | 是否有上一页 | boolean | boolean |
| └─ hasNext | 是否有下一页 | boolean | boolean |

**响应示例**：

```json
{
  "code": 0,
  "message": "",
  "timestamp": 0,
  "data": { // 分页响应结果
    "records": [ // 数据列表
      {
        "id": 0, // 节点ID
        "name": "", // 节点名称
        "type": "", // 节点类型：organization-组织机构, department-部门, user-用户, worker-施工人员
        "grade": "", // 组织机构等级（仅organization类型有值，26代表施工标段）
        "children": "", // 子节点
        "personId": "", // 用户ID（仅user类型有值，对应DATAL_USER.id）
        "username": "", // 登录账号（仅user类型有值）
        "isContact": false, // 是否已配置为报警联系人（仅user类型有值）
        "contactId": 0, // 联系人记录ID（isContact=true时有值）
        "sectionIds": "", // 施工标段ID（逗号分隔，仅user类型有值）
        "sectionNames": "", // 施工标段名称（逗号分隔，仅user类型有值）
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
    ],
    "total": 0, // 总记录数
    "pageNum": 0, // 当前页码
    "pageSize": 0, // 每页数量
    "totalPages": 0, // 总页数
    "hasPrevious": false, // 是否有上一页
    "hasNext": false // 是否有下一页
  }
}
```

[返回目录](<../目录.md#tag-报警联系人管理>)
