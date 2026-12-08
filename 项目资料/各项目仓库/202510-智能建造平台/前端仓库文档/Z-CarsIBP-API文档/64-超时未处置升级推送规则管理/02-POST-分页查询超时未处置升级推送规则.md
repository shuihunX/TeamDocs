# 分页查询超时未处置升级推送规则

**接口地址**：`/znjz/ibp-service/api/alarm/escalation/page`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：支持按规则名称模糊、系统简称、是否启用过滤，返回各规则已配置的推送人员

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| orderBy | 排序字段 | body | false | string | string |
| isAsc | 是否升序排序 | body | false | boolean | boolean |
| ruleName | 规则名称（模糊查询） | body | false | string | string |
| system | 系统简称 | body | false | string | string |
| enabled | 是否启用：1-启用，0-停用 | body | false | integer(int32) | integer(int32) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultAlarmEscalationRuleVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultAlarmEscalationRuleVO | PageResultAlarmEscalationRuleVO |
| └─ records | 数据列表 | array | AlarmEscalationRuleVO |
| │ └─ id | 主键ID | integer(int64) | integer(int64) |
| │ └─ ruleName | 规则名称 | string | string |
| │ └─ timeoutMinutes | 超时分钟数 | integer(int32) | integer(int32) |
| │ └─ system | 系统简称，空=全部系统 | string | string |
| │ └─ warningTypes | 报警类型，逗号分隔，空=全部类型 | string | string |
| │ └─ enabled | 是否启用：1-启用，0-停用 | integer(int32) | integer(int32) |
| │ └─ sortNo | 排序号 | integer(int32) | integer(int32) |
| │ └─ remark | 备注 | string | string |
| │ └─ createTime | 创建时间 | string(date-time) | string(date-time) |
| │ └─ updateTime | 修改时间 | string(date-time) | string(date-time) |
| │ └─ persons | 推送人员列表 | array | AlarmEscalationPersonVO |
| │ │ └─ id | 主键ID | integer(int64) | integer(int64) |
| │ │ └─ personId | 人员ID | string | string |
| │ │ └─ personName | 人员姓名 | string | string |
| │ │ └─ sourceType | 人员来源：worker=作业人员, user=系统用户 | string | string |
| │ │ └─ projectIds | 推送范围-项目ID，逗号分隔，空=不限项目 | string | string |
| │ │ └─ sectionIds | 推送范围-标段ID，逗号分隔，空=不限标段 | string | string |
| │ │ └─ sectionNames | 推送范围-标段名称，逗号分隔 | string | string |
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
        "ruleName": "", // 规则名称
        "timeoutMinutes": 0, // 超时分钟数
        "system": "", // 系统简称，空=全部系统
        "warningTypes": "", // 报警类型，逗号分隔，空=全部类型
        "enabled": 0, // 是否启用：1-启用，0-停用
        "sortNo": 0, // 排序号
        "remark": "", // 备注
        "createTime": "", // 创建时间
        "updateTime": "", // 修改时间
        "persons": [ // 推送人员列表
          {
            "id": 0, // 主键ID
            "personId": "", // 人员ID
            "personName": "", // 人员姓名
            "sourceType": "", // 人员来源：worker=作业人员, user=系统用户
            "projectIds": "", // 推送范围-项目ID，逗号分隔，空=不限项目
            "sectionIds": "", // 推送范围-标段ID，逗号分隔，空=不限标段
            "sectionNames": "" // 推送范围-标段名称，逗号分隔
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

[返回目录](<../目录.md#tag-超时未处置升级推送规则管理>)
