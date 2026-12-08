# 分页查询报警联系人

**接口地址**：`/znjz/ibp-service/api/alarm/contact/alarmContactPersonpage`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：分页查询报警联系人

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| orderBy | 排序字段 | body | false | string | string |
| isAsc | 是否升序排序 | body | false | boolean | boolean |
| personName | 联系人姓名 | body | false | string | string |
| organizationId | 组织机构ID（过滤该组织下直接挂的用户） | body | false | integer(int64) | integer(int64) |
| departmentId | 部门ID（过滤该部门及其子部门下的用户） | body | false | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultAlarmContactPersonVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultAlarmContactPersonVO | PageResultAlarmContactPersonVO |
| └─ records | 数据列表 | array | AlarmContactPersonVO |
| │ └─ id | 主键ID | integer(int64) | integer(int64) |
| │ └─ personId | 联系人ID | string | string |
| │ └─ personName | 联系人姓名 | string | string |
| │ └─ sourceType | 人员来源：worker=作业人员(PER_MAGE_WORKER), user=系统用户(DATAL_USER) | string | string |
| │ └─ personPhone | 联系人手机号（111****1111） | string | string |
| │ └─ canNotifyWechat | 是否可推送微信公众号：true-已绑定公众号可推送，false-不可推送 | boolean | boolean |
| │ └─ remark | 备注 | string | string |
| │ └─ rules | 推送规则列表 | array | AlarmContactRuleVO |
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
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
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
        "id": 0, // 主键ID
        "personId": "", // 联系人ID
        "personName": "", // 联系人姓名
        "sourceType": "", // 人员来源：worker=作业人员(PER_MAGE_WORKER), user=系统用户(DATAL_USER)
        "personPhone": "", // 联系人手机号（111****1111）
        "canNotifyWechat": false, // 是否可推送微信公众号：true-已绑定公众号可推送，false-不可推送
        "remark": "", // 备注
        "rules": [ // 推送规则列表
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
        ],
        "createTime": "", // 创建时间
        "updateTime": "" // 修改时间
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
