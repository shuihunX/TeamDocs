# 建设单位人员

**接口地址**：`/znjz/ibp-service/api/alarm/escalation/contact/constructionUnitPage`

**请求方式**：`POST`

**请求数据类型**：`application/json`

**响应数据类型**：`*/*`

**接口描述**：用户表关联UNIT_PERSON_DETAILS，项目组织类型为建设单位，来源 user

**请求参数**：

| 参数名称 | 参数说明 | 请求类型 | 是否必须 | 数据类型 | schema |
| --- | --- | --- | --- | --- | --- |
| pageNum | 页码，从1开始 | body | false | integer(int32) | integer(int32) |
| pageSize | 每页数量 | body | false | integer(int32) | integer(int32) |
| orderBy | 排序字段 | body | false | string | string |
| isAsc | 是否升序排序 | body | false | boolean | boolean |
| keyword | 姓名（模糊查询） | body | false | string | string |
| projectId | 项目ID | body | false | integer(int64) | integer(int64) |
| sectionId | 标段ID（仅作业人员支持） | body | false | integer(int64) | integer(int64) |

**响应状态**：

| 状态码 | 说明 | schema |
| --- | --- | --- |
| 200 | OK | ResultPageResultAlarmEscalationContactVO |

**响应参数**：

| 参数名称 | 参数说明 | 类型 | schema |
| --- | --- | --- | --- |
| code |  | integer(int32) | integer(int32) |
| message |  | string | string |
| timestamp |  | integer(int64) | integer(int64) |
| data | 分页响应结果 | PageResultAlarmEscalationContactVO | PageResultAlarmEscalationContactVO |
| └─ records | 数据列表 | array | AlarmEscalationContactVO |
| │ └─ personId | 人员ID（提交规则时回填） | string | string |
| │ └─ personName | 人员姓名（提交规则时回填） | string | string |
| │ └─ sourceType | 人员来源：worker=作业人员, user=系统用户（提交规则时回填） | string | string |
| │ └─ unitName | 所属单位（作业人员为劳务公司；管理人员此项为空） | string | string |
| │ └─ deptName | 部门/队室名称（管理人员主要看这个字段） | string | string |
| │ └─ projectId | 项目ID | integer(int64) | integer(int64) |
| │ └─ sectionId | 标段ID（仅作业人员） | integer(int64) | integer(int64) |
| │ └─ sectionName | 标段名称（仅作业人员） | string | string |
| │ └─ workTypeName | 工种/岗位（仅作业人员） | string | string |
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
        "personId": "", // 人员ID（提交规则时回填）
        "personName": "", // 人员姓名（提交规则时回填）
        "sourceType": "", // 人员来源：worker=作业人员, user=系统用户（提交规则时回填）
        "unitName": "", // 所属单位（作业人员为劳务公司；管理人员此项为空）
        "deptName": "", // 部门/队室名称（管理人员主要看这个字段）
        "projectId": 0, // 项目ID
        "sectionId": 0, // 标段ID（仅作业人员）
        "sectionName": "", // 标段名称（仅作业人员）
        "workTypeName": "" // 工种/岗位（仅作业人员）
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

[返回目录](<../目录.md#tag-超时未处置升级推送-选人>)
