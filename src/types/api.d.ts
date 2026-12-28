export interface paths {
    "/api/v1/system/users/{userId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询用户详情（包含部门和角色摘要） */
        get: operations["get"];
        put: operations["update"];
        post?: never;
        delete: operations["delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/users/{userId}/roles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["roles"];
        put: operations["assignRoles"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/roles/{roleId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_1"];
        put: operations["update_1"];
        post?: never;
        delete: operations["delete_1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/roles/{roleId}/menus": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["assignMenus"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/menus/{menuId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_2"];
        put: operations["update_2"];
        post?: never;
        delete: operations["delete_2"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/mcp/access": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 启停 MCP 接入，保留未撤销的令牌 */
        put: operations["system_mcp_access"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/long-tokens/{scopeCode}/{tokenId}/authorization": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * 修改长期Token允许调用的接口
         * @description 从已声明的接口中选择 apiCodes。传 [] 清空授权。version 和 authorizationVersion 均取自同一条最新元数据。
         */
        put: operations["system_long_token_authorization_update"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/jobs/{jobId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_3"];
        put: operations["update_3"];
        post?: never;
        delete: operations["delete_3"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/jdbc-sources/{code}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 修改第三方 JDBC 数据源 */
        put: operations["system_jdbc_source_update"];
        post?: never;
        /** 删除已停用的数据源 */
        delete: operations["system_jdbc_source_delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/jdbc-sources/{code}/enabled": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 启停第三方 JDBC 数据源 */
        put: operations["system_jdbc_source_enabled"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/http-connections/{code}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 修改第三方 HTTP 连接 */
        put: operations["system_http_connection_update"];
        post?: never;
        /** 删除已停用的 HTTP 连接 */
        delete: operations["system_http_connection_delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/http-connections/{code}/enabled": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 启停第三方 HTTP 连接 */
        put: operations["system_http_connection_enabled"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/dicts/types/{dictTypeId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["type"];
        put: operations["updateType"];
        post?: never;
        delete: operations["deleteType"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/dicts/items/{dictItemId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["updateItem"];
        post?: never;
        delete: operations["deleteItem"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/depts/{deptId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_4"];
        put: operations["update_4"];
        post?: never;
        delete: operations["delete_4"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/configs/{configId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_5"];
        /** @description 2026-10-29：受管连接参数 nari.jdbc.mes／nari.jdbc.wms（含大小写变体）禁止通过本通用接口创建、改名、更新或删除，返回HTTP 400；改用 /api/v1/business/nari-logistics/jdbc-configs/{profile}。普通参数语义不变。 */
        put: operations["update_5"];
        post?: never;
        /** @description 2026-10-29：受管连接参数 nari.jdbc.mes／nari.jdbc.wms（含大小写变体）禁止通过本通用接口创建、改名、更新或删除，返回HTTP 400；改用 /api/v1/business/nari-logistics/jdbc-configs/{profile}。普通参数语义不变。 */
        delete: operations["delete_5"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/code-rules/{ruleId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_6"];
        put: operations["update_6"];
        post?: never;
        delete: operations["delete_6"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页查询用户（包含部门和角色摘要） */
        get: operations["page"];
        put?: never;
        post: operations["create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/users/{userId}/password/reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["resetPassword"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/users/batch/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 批量删除用户 */
        post: operations["batchDelete"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/roles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["page_1"];
        put?: never;
        post: operations["create_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/roles/batch/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 批量删除角色 */
        post: operations["batchDelete_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/menus": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["list"];
        put?: never;
        post: operations["create_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/menus/batch/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 批量删除菜单子树 */
        post: operations["batchDelete_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/mcp/tokens": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页读取 MCP 令牌元数据，每页最多 100 条 */
        get: operations["system_mcp_tokens"];
        put?: never;
        /** 创建 MCP 个人令牌，仅本次返回明文 */
        post: operations["system_mcp_issue"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/mcp/tokens/{tokenId}/revoke": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 永久撤销指定 MCP 令牌 */
        post: operations["system_mcp_revoke"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/long-tokens": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 分页查询长期Token元数据
         * @description 使用用户登录令牌查询指定接入范围的凭据元数据。列表不返回明文。
         */
        get: operations["system_long_token_page"];
        put?: never;
        /**
         * 创建长期Token（明文仅返回一次）
         * @description 创建成功仅返回一次明文。省略 apiCodes 时沿用接入范围的兼容授权，FOUNDATION 无默认授权。显式传 [] 表示不授权任何接口。
         */
        post: operations["system_long_token_create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/long-tokens/{scopeCode}/{tokenId}/revoke": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 停用长期Token
         * @description 仅现有用户登录凭据可管理；第三方长期接入Token不能调用。需求确认，候选未冻结；仅隔离验证，未部署。
         */
        post: operations["system_long_token_revoke"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/jobs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["page_2"];
        put?: never;
        post: operations["create_3"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/jobs/{jobId}/run": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["runNow"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/jobs/{jobId}/resume": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["resume"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/jobs/{jobId}/pause": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["pause"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/jobs/batch/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 批量删除定时任务 */
        post: operations["batchDelete_3"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/jdbc-sources": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页查询第三方 JDBC 数据源 */
        get: operations["system_jdbc_source_page"];
        put?: never;
        /** 新建第三方 JDBC 数据源 */
        post: operations["system_jdbc_source_create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/jdbc-sources/{code}/test": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 测试已保存的数据源连接 */
        post: operations["system_jdbc_source_test"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/imports/{resource}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 2026-10-21.2：资源处理器声明格式，既有资源只接受CSV。resource=nari-fixture-initialization支持.xlsx＋INSERT_ONLY，最多1000箱、10MiB，Sheet为治具初始化和填写说明；containerCode／confirmedLoaded／remark均为文本，每箱confirmedLoaded=YES。只初始化已有启用BOX／FIXTURE_BOX台账的UNKNOWN首次投用箱（新台账数量可空），重复已初始化箱跳过且不覆盖USED或预占。任一无效行在同一业务事务回滚。查询任务status：PENDING／RUNNING／SUCCESS／FAILURE／CANCELED；本资源成功后resultFileId=null，没有结果文件，也不直接返回successRows／新增数／跳过数。内部完成行计数含跳过，不能当本次新增可用箱数；详情通过任务日志、实际状态及初始化操作证据核对。/result只在resultFileId非空时下载，本资源成功调用/result返回404并非导入失败；FAILURE查看failureReason。本资源失败一般无逐行结果文件。不是13对象多Sheet基础资料导入。 */
        post: operations["create_4"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/imports/{resource}/tasks/{taskId}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** @description 2026-10-21.2：资源处理器声明格式，既有资源只接受CSV。resource=nari-fixture-initialization支持.xlsx＋INSERT_ONLY，最多1000箱、10MiB，Sheet为治具初始化和填写说明；containerCode／confirmedLoaded／remark均为文本，每箱confirmedLoaded=YES。只初始化已有启用BOX／FIXTURE_BOX台账的UNKNOWN首次投用箱（新台账数量可空），重复已初始化箱跳过且不覆盖USED或预占。任一无效行在同一业务事务回滚。查询任务status：PENDING／RUNNING／SUCCESS／FAILURE／CANCELED；本资源成功后resultFileId=null，没有结果文件，也不直接返回successRows／新增数／跳过数。内部完成行计数含跳过，不能当本次新增可用箱数；详情通过任务日志、实际状态及初始化操作证据核对。/result只在resultFileId非空时下载，本资源成功调用/result返回404并非导入失败；FAILURE查看failureReason。本资源失败一般无逐行结果文件。不是13对象多Sheet基础资料导入。 */
        post: operations["cancel"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/http-connections": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页查询第三方 HTTP 连接 */
        get: operations["system_http_connection_page"];
        put?: never;
        /** 新建第三方 HTTP 连接 */
        post: operations["system_http_connection_create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/http-connections/{code}/test": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 测试已保存的 HTTP 连接 */
        post: operations["system_http_connection_test"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/dicts/types": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["types"];
        put?: never;
        post: operations["createType"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/dicts/types/batch/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 批量删除字典类型及其字典项 */
        post: operations["batchDeleteTypes"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/dicts/refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["refresh"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/dicts/items": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["batch"];
        put?: never;
        post: operations["createItem"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/dicts/items/sort": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["sortItems"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/dicts/items/batch/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["batchItemStatus"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/dicts/items/batch/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 批量删除字典项 */
        post: operations["batchDeleteItems"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/dicts/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["importCsv"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/depts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["list_1"];
        put?: never;
        post: operations["create_5"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/depts/batch/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 批量删除部门子树 */
        post: operations["batchDelete_4"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/configs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["page_3"];
        put?: never;
        /** @description 2026-10-29：受管连接参数 nari.jdbc.mes／nari.jdbc.wms（含大小写变体）禁止通过本通用接口创建、改名、更新或删除，返回HTTP 400；改用 /api/v1/business/nari-logistics/jdbc-configs/{profile}。普通参数语义不变。 */
        post: operations["create_6"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/configs/refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["refresh_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/configs/batch/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 批量删除系统参数
         * @description 2026-10-29：受管连接参数 nari.jdbc.mes／nari.jdbc.wms（含大小写变体）禁止通过本通用接口创建、改名、更新或删除，返回HTTP 400；改用 /api/v1/business/nari-logistics/jdbc-configs/{profile}。普通参数语义不变。
         */
        post: operations["batchDelete_5"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/code-rules": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["page_4"];
        put?: never;
        post: operations["create_7"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/code-rules/{ruleCode}/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["preview"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/code-rules/{ruleCode}/next": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["next"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/code-rules/batch/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 批量删除编码规则及其流水 */
        post: operations["batchDelete_6"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/async-tasks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["page_5"];
        put?: never;
        post: operations["create_8"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/async-tasks/{taskId}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["cancel_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/files": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["page_6"];
        put?: never;
        post: operations["upload"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/files/batch/delete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 批量删除文件 */
        post: operations["batchDelete_7"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/dashboard/refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["refresh_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 使用原登录令牌刷新会话
         * @description 在 refreshExpiresAt 前提交原 Bearer 令牌，无请求体。刷新成功后原令牌失效，后续请求改用新令牌。
         */
        post: operations["refresh_3"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/password": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 修改密码并撤销该账号的所有登录令牌 */
        post: operations["changePassword"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 退出登录并撤销当前令牌 */
        post: operations["logout"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 使用账号密码登录
         * @description 登录成功后使用 token 作为 Bearer 凭据。roles、menus 和 permissions 用于页面导航与路由。
         */
        post: operations["login"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/roles/{roleId}/menu-ids": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["menuIds"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/mcp": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 读取 MCP 接入开关 */
        get: operations["system_mcp_state"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/mcp/calls": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 分页读取最近 1000 条脱敏 MCP 工具调用，每页最多 100 条 */
        get: operations["system_mcp_calls"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/long-tokens/scopes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 查询长期Token接入范围
         * @description 仅现有用户登录凭据可管理；第三方长期接入Token不能调用。需求确认，候选未冻结；仅隔离验证，未部署。
         */
        get: operations["system_long_token_scopes"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/long-tokens/interfaces": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 查询后端声明的可授权接口
         * @description 仅现有用户登录凭据可管理；第三方长期接入Token不能调用。需求确认，候选未冻结；仅隔离验证，未部署。
         */
        get: operations["system_long_token_interfaces"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/lifecycle/overview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["overview"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/lifecycle/cleanup-logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["cleanupLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/jobs/{jobId}/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["logs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/jobs/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["logs_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/jobs/handlers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["handlers"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/imports/{resource}/template": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 2026-10-21.2：资源处理器声明格式，既有资源只接受CSV。resource=nari-fixture-initialization支持.xlsx＋INSERT_ONLY，最多1000箱、10MiB，Sheet为治具初始化和填写说明；containerCode／confirmedLoaded／remark均为文本，每箱confirmedLoaded=YES。只初始化已有启用BOX／FIXTURE_BOX台账的UNKNOWN首次投用箱（新台账数量可空），重复已初始化箱跳过且不覆盖USED或预占。任一无效行在同一业务事务回滚。查询任务status：PENDING／RUNNING／SUCCESS／FAILURE／CANCELED；本资源成功后resultFileId=null，没有结果文件，也不直接返回successRows／新增数／跳过数。内部完成行计数含跳过，不能当本次新增可用箱数；详情通过任务日志、实际状态及初始化操作证据核对。/result只在resultFileId非空时下载，本资源成功调用/result返回404并非导入失败；FAILURE查看failureReason。本资源失败一般无逐行结果文件。不是13对象多Sheet基础资料导入。 */
        get: operations["template"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/imports/{resource}/tasks/{taskId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 2026-10-21.2：资源处理器声明格式，既有资源只接受CSV。resource=nari-fixture-initialization支持.xlsx＋INSERT_ONLY，最多1000箱、10MiB，Sheet为治具初始化和填写说明；containerCode／confirmedLoaded／remark均为文本，每箱confirmedLoaded=YES。只初始化已有启用BOX／FIXTURE_BOX台账的UNKNOWN首次投用箱（新台账数量可空），重复已初始化箱跳过且不覆盖USED或预占。任一无效行在同一业务事务回滚。查询任务status：PENDING／RUNNING／SUCCESS／FAILURE／CANCELED；本资源成功后resultFileId=null，没有结果文件，也不直接返回successRows／新增数／跳过数。内部完成行计数含跳过，不能当本次新增可用箱数；详情通过任务日志、实际状态及初始化操作证据核对。/result只在resultFileId非空时下载，本资源成功调用/result返回404并非导入失败；FAILURE查看failureReason。本资源失败一般无逐行结果文件。不是13对象多Sheet基础资料导入。 */
        get: operations["task"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/imports/{resource}/tasks/{taskId}/result": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 2026-10-21.2：资源处理器声明格式，既有资源只接受CSV。resource=nari-fixture-initialization支持.xlsx＋INSERT_ONLY，最多1000箱、10MiB，Sheet为治具初始化和填写说明；containerCode／confirmedLoaded／remark均为文本，每箱confirmedLoaded=YES。只初始化已有启用BOX／FIXTURE_BOX台账的UNKNOWN首次投用箱（新台账数量可空），重复已初始化箱跳过且不覆盖USED或预占。任一无效行在同一业务事务回滚。查询任务status：PENDING／RUNNING／SUCCESS／FAILURE／CANCELED；本资源成功后resultFileId=null，没有结果文件，也不直接返回successRows／新增数／跳过数。内部完成行计数含跳过，不能当本次新增可用箱数；详情通过任务日志、实际状态及初始化操作证据核对。/result只在resultFileId非空时下载，本资源成功调用/result返回404并非导入失败；FAILURE查看failureReason。本资源失败一般无逐行结果文件。不是13对象多Sheet基础资料导入。 */
        get: operations["result"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/dicts/{dictCode}/items": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["items"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/dicts/types/{dictTypeId}/object-usages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 查询字典被对象模型字段引用的明细 */
        get: operations["objectUsages"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/dicts/types/{dictTypeId}/disable-impact": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["disableImpact"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/dicts/template": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["template_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/dicts/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["changeLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/dicts/items/manage": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["manageItems"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/dicts/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["export"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/depts/tree": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["tree"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/configs/value/{key}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["value"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/configs/key/{key}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["getByKey"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/async-tasks/{taskId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_34"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/system/async-tasks/{taskId}/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["logs_2"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/monitor/logs/operation": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["operationLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/monitor/logs/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["loginLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/monitor/logs/api": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["apiLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/monitor/audit-logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["page_34"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/files/{fileId}/download": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["download"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/dashboard/overview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["overview_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/dashboard/connections": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 读取运行连接状态缓存
         * @description 只要求有效登录；单项异常仍返回200。读取不触发外部探测。基础服务在前，按id排序。
         *
         *     2026-11-17：新增SAP缴库服务nari.sap.warehouse。UP仅指配置中的认证及申请服务端口可达，不代表认证或缴库业务成功；监控不取Token、不发送HTTP或提交申请。通用items字段不变。
         */
        get: operations["getRuntimeConnections"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/bootstrap/modules": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 读取基座名称、技术基线与模块列表 */
        get: operations["modules"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 读取当前用户和页面权限 */
        get: operations["me"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/files/{fileId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete: operations["delete_34"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        ApiResultVoid: {
            /** Format: int32 */
            code: number;
            message: string;
            data: null;
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        UserRequest: {
            username: string;
            password: string;
            realName: string;
            email?: string;
            phone?: string;
            /** Format: int32 */
            status?: number;
            remark?: string;
            /** Format: int64 */
            deptId?: number;
            roleIds?: number[];
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version?: number;
        };
        ApiResultUserResponse: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["UserResponse"] | null;
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        UserDeptSummary: {
            /** Format: int64 */
            deptId: number;
            /** Format: int64 */
            parentId: number;
            deptCode: string;
            deptName: string;
            /** Format: int32 */
            status: number;
        };
        UserResponse: {
            /** Format: int64 */
            userId: number;
            /** Format: int64 */
            deptId: number | null;
            username: string;
            realName: string;
            email: string | null;
            phone: string | null;
            /** Format: int32 */
            status: number;
            remark: string | null;
            /** Format: int32 */
            failedLoginCount: number;
            /** Format: date-time */
            lockedUntil: string | null;
            /** Format: date-time */
            passwordUpdatedTime: string | null;
            /** Format: date-time */
            lastLoginTime: string | null;
            /** Format: int32 */
            version: number;
            /** Format: date-time */
            createdTime: string | null;
            /** Format: date-time */
            updatedTime: string | null;
            /** @description 关联部门摘要；未分配部门或历史部门不存在时为 null */
            department: components["schemas"]["UserDeptSummary"] | null;
            /** @description 关联角色摘要；没有角色时返回空数组 */
            roles: components["schemas"]["UserRoleSummary"][];
        };
        UserRoleSummary: {
            /** Format: int64 */
            roleId: number;
            roleCode: string;
            roleName: string;
            /** Format: int32 */
            status: number;
        };
        /** @description 替换整个授权集合。省略 ids、传 null 或空数组均清空授权。version 是父资源当前版本。 */
        IdListRequest: {
            ids?: number[] | null;
            /**
             * Format: int32
             * @description 父资源当前版本
             * @example 1
             */
            version: number;
        };
        RoleRequest: {
            roleCode: string;
            roleName: string;
            /** Format: int32 */
            status?: number;
            remark?: string;
            menuIds?: number[];
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version?: number;
        };
        ApiResultSysRole: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["SysRole"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        SysRole: {
            /** Format: int64 */
            roleId: number;
            roleCode: string;
            roleName: string;
            /** Format: int32 */
            status: number;
            remark: string | null;
            /** Format: int32 */
            version: number;
            /** Format: date-time */
            createdTime: string | null;
            /** Format: date-time */
            updatedTime: string | null;
        };
        MenuRequest: {
            /** Format: int64 */
            parentId?: number;
            menuName: string;
            menuType: string;
            path?: string;
            component?: string;
            /** @enum {string} */
            terminalType?: "PC" | "MOBILE" | "OT";
            externalUrl?: string;
            permission?: string;
            icon?: string;
            /** Format: int32 */
            sortNo?: number;
            visible?: boolean;
            /** Format: int32 */
            status?: number;
            remark?: string;
            syncParentRoleAssignments?: boolean;
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version?: number;
        };
        ApiResultSysMenu: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["SysMenu"] | null;
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        SysMenu: {
            /** Format: int64 */
            menuId: number;
            /** Format: int64 */
            parentId: number;
            menuName: string;
            menuType: string;
            path: string | null;
            component: string | null;
            terminalType: string;
            externalUrl: string | null;
            permission: string | null;
            icon: string | null;
            /** Format: int32 */
            sortNo: number;
            visible: boolean;
            /** Format: int32 */
            status: number;
            remark: string | null;
            /** Format: int32 */
            version: number;
            /** Format: date-time */
            createdTime: string | null;
            /** Format: date-time */
            updatedTime: string | null;
        };
        McpAccess: {
            enabled: boolean;
            /** Format: int32 */
            version: number;
        };
        ApiResultMcpAccess: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["McpAccess"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        Authorization: {
            apiCodes: string[];
            /** Format: int32 */
            authorizationVersion: number;
            /** Format: int32 */
            version: number;
        };
        ApiResultMetadata: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["Metadata"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        Metadata: {
            tokenId: string;
            name: string;
            scopeCode: string;
            scopeName: string;
            enabled: boolean;
            /** Format: int32 */
            version: number;
            /** Format: date-time */
            createdTime: string;
            /** Format: date-time */
            revokedTime: string | null;
            apiCodes: string[];
            /** Format: int32 */
            authorizationVersion: number;
        };
        JobRequest: {
            jobName: string;
            jobGroup?: string;
            /** @description SYSTEM 或 BUSINESS，忽略大小写。创建时默认 BUSINESS，更新省略时保留原值。 */
            jobScope?: string;
            /** @description 省略 scheduleType 或使用 CRON 时须传有效的 Quartz 表达式 */
            cronExpression?: string;
            jobType?: string;
            jobData?: string;
            /**
             * @default FORBID
             * @enum {string}
             */
            concurrencyPolicy: "FORBID" | "ALLOW";
            /** Format: int32 */
            timeoutSeconds?: number;
            /**
             * Format: int32
             * @description 大于 0 时须使用 RETRY_THEN_FAIL
             */
            maxRetries?: number;
            /** Format: int32 */
            retryIntervalSeconds?: number;
            idempotencyKeyExpression?: string;
            /**
             * @default FAIL_AND_RECORD
             * @enum {string}
             */
            failureStrategy: "FAIL_AND_RECORD" | "RETRY_THEN_FAIL";
            paramsSchemaJson?: string;
            /** Format: int32 */
            status?: number;
            remark?: string;
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version?: number;
            /**
             * @description CRON（省略时默认）或 INTERVAL
             * @default CRON
             * @enum {string}
             */
            scheduleType: "CRON" | "INTERVAL";
            /**
             * Format: int32
             * @description INTERVAL 时必填，100～86400000 毫秒。小于 1000 时要求 SUMMARY、禁止并发、零重试。
             */
            intervalMillis?: number;
            /**
             * @description ALL（省略时默认）或 SUMMARY；亚秒任务须 SUMMARY
             * @default ALL
             * @enum {string}
             */
            logPolicy: "ALL" | "SUMMARY";
            /**
             * Format: int32
             * @description SUMMARY 汇总窗口，10～3600 秒，默认60
             */
            logSummarySeconds?: number;
        };
        ApiResultSysJob: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["SysJob"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        SysJob: {
            /** Format: int64 */
            jobId: number;
            jobName: string;
            jobGroup: string;
            jobScope: string;
            sourceType: string;
            sourceRef: string | null;
            protectedFlag: boolean;
            cronExpression: string;
            jobType: string;
            jobData: string | null;
            concurrencyPolicy: string;
            /** Format: int32 */
            timeoutSeconds: number;
            /** Format: int32 */
            maxRetries: number;
            /** Format: int32 */
            retryIntervalSeconds: number;
            idempotencyKeyExpression: string | null;
            failureStrategy: string;
            paramsSchemaJson: string | null;
            /** Format: int32 */
            status: number;
            remark: string | null;
            /** Format: int32 */
            version: number;
            /** Format: date-time */
            createdTime: string | null;
            /** Format: date-time */
            updatedTime: string | null;
            scheduleType: string;
            /** Format: int32 */
            intervalMillis: number | null;
            logPolicy: string;
            /** Format: int32 */
            logSummarySeconds: number;
        };
        /** @description 新增时不提交 version。 */
        JdbcSourceWrite: {
            code: string;
            name: string;
            /** @description 使用已注册的驱动类型，空白基座支持 MYSQL */
            type: string;
            host: string;
            /** Format: int32 */
            port: number;
            database: string;
            username: string;
            /** @description 非空白密码，UTF-8 编码不超过 128 字节 */
            password: string;
            enabled: boolean;
        };
        ApiResultJdbcSourceView: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["JdbcSourceView"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        JdbcSourceView: {
            code: string;
            name: string;
            type: string;
            host: string;
            /** Format: int32 */
            port: number;
            database: string;
            username: string;
            enabled: boolean;
            /** Format: int32 */
            version: number;
        };
        JdbcSourceToggle: {
            enabled: boolean;
            /** Format: int32 */
            version: number;
        };
        /** @description 新增时不提交 version。 */
        HttpConnectionWrite: {
            code: string;
            name: string;
            enabled: boolean;
            /**
             * Format: int32
             * @description 连接超时不得大于总超时 timeoutMs
             */
            connectTimeoutMs: number;
            /** Format: int32 */
            timeoutMs: number;
            /** Format: int32 */
            maxConcurrency: number;
            /** Format: int32 */
            maxResponseBytes: number;
        };
        ApiResultHttpConnectionView: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["HttpConnectionView"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        HttpConnectionView: {
            code: string;
            name: string;
            enabled: boolean;
            /** Format: int32 */
            connectTimeoutMs: number;
            /** Format: int32 */
            timeoutMs: number;
            /** Format: int32 */
            maxConcurrency: number;
            /** Format: int32 */
            maxResponseBytes: number;
            /** Format: int32 */
            version: number;
            /**
             * @description 部署认证类型，未绑定时为 null
             * @enum {string|null}
             */
            authType: "NONE" | "BASIC" | "BEARER" | "API_KEY" | null;
            probeRegistered: boolean;
        };
        HttpConnectionToggle: {
            enabled: boolean;
            /** Format: int32 */
            version: number;
        };
        DictTypeRequest: {
            dictCode: string;
            dictName: string;
            dictScope?: string;
            /** Format: int32 */
            status?: number;
            remark?: string;
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version?: number;
        };
        ApiResultSysDictType: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["SysDictType"] | null;
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        SysDictType: {
            /** Format: int64 */
            dictTypeId: number;
            dictCode: string;
            dictName: string;
            dictScope: string;
            /** Format: int32 */
            status: number;
            builtinFlag: boolean;
            remark: string | null;
            /** Format: int32 */
            version: number;
            /** Format: date-time */
            createdTime: string | null;
            /** Format: date-time */
            updatedTime: string | null;
        };
        DictItemRequest: {
            dictCode: string;
            itemLabel: string;
            itemValue: string;
            tagType?: string;
            /** Format: int32 */
            sortNo?: number;
            /** Format: int32 */
            status?: number;
            remark?: string;
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version?: number;
        };
        ApiResultSysDictItem: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["SysDictItem"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        SysDictItem: {
            /** Format: int64 */
            dictItemId: number;
            dictCode: string;
            itemLabel: string;
            itemValue: string;
            tagType: string | null;
            /** Format: int32 */
            sortNo: number;
            /** Format: int32 */
            status: number;
            builtinFlag: boolean;
            remark: string | null;
            /** Format: int32 */
            version: number;
            /** Format: date-time */
            createdTime: string | null;
            /** Format: date-time */
            updatedTime: string | null;
        };
        DeptRequest: {
            /** Format: int64 */
            parentId?: number;
            deptCode: string;
            deptName: string;
            leader?: string;
            phone?: string;
            email?: string;
            /** Format: int32 */
            sortNo?: number;
            /** Format: int32 */
            status?: number;
            remark?: string;
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version?: number;
        };
        ApiResultSysDept: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["SysDept"] | null;
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        SysDept: {
            /** Format: int64 */
            deptId: number;
            /** Format: int64 */
            parentId: number;
            ancestors: string;
            deptCode: string;
            deptName: string;
            leader: string | null;
            phone: string | null;
            email: string | null;
            /** Format: int32 */
            sortNo: number;
            /** Format: int32 */
            status: number;
            remark: string | null;
            /** Format: int32 */
            version: number;
            /** Format: date-time */
            createdTime: string | null;
            /** Format: date-time */
            updatedTime: string | null;
            children: components["schemas"]["SysDept"][];
        };
        ConfigRequest: {
            configKey: string;
            configValue: string;
            configType?: string;
            configGroup?: string;
            configScope?: string;
            editable?: boolean;
            sensitiveFlag?: boolean;
            remark?: string;
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version?: number;
        };
        ApiResultSysConfig: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["SysConfig"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        SysConfig: {
            /** Format: int64 */
            configId: number;
            configKey: string;
            configValue: string;
            configType: string;
            configGroup: string | null;
            configScope: string;
            editable: boolean;
            sensitiveFlag: boolean;
            remark: string | null;
            /** Format: int32 */
            version: number;
            /** Format: date-time */
            createdTime: string | null;
            /** Format: date-time */
            updatedTime: string | null;
        };
        CodeRuleRequest: {
            ruleCode?: string;
            ruleName: string;
            prefix?: string;
            datePattern?: string;
            separator?: string;
            /** Format: int32 */
            sequenceLength?: number;
            /** Format: int64 */
            sequenceStart?: number;
            /** Format: int64 */
            sequenceStep?: number;
            resetScope?: string;
            /** Format: int32 */
            status?: number;
            remark?: string;
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version?: number;
        };
        ApiResultSysCodeRule: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["SysCodeRule"] | null;
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        SysCodeRule: {
            /** Format: int64 */
            ruleId: number;
            ruleCode: string;
            ruleName: string;
            prefix: string;
            datePattern: string;
            codeSeparator: string;
            /** Format: int32 */
            sequenceLength: number;
            /** Format: int64 */
            sequenceStart: number;
            /** Format: int64 */
            sequenceStep: number;
            resetScope: string;
            /** Format: int32 */
            status: number;
            remark: string | null;
            /** Format: int32 */
            version: number;
            /** Format: date-time */
            createdTime: string | null;
            /** Format: date-time */
            updatedTime: string | null;
        };
        ResetPasswordRequest: {
            newPassword: string;
            /**
             * Format: int32
             * @description 用户当前版本
             * @example 1
             */
            version: number;
        };
        /** @description 带乐观锁版本的标准批量操作请求，单次最多 1000 条 */
        BatchVersionedIdsRequest: {
            /** @description 待操作的资源及其当前版本 */
            items: components["schemas"]["Item"][];
        };
        Item: {
            /**
             * Format: int64
             * @description 资源 ID
             * @example 1
             */
            id: number;
            /**
             * Format: int32
             * @description 读取资源时获得的版本
             * @example 1
             */
            version: number;
        };
        McpIssue: {
            name: string;
        };
        ApiResultMcpIssued: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["McpIssued"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        McpIssued: {
            metadata: components["schemas"]["McpToken"];
            readonly token: string;
        };
        McpToken: {
            tokenId: string;
            name: string;
            enabled: boolean;
            /** Format: int32 */
            version: number;
            /** Format: date-time */
            createdTime: string;
            /** Format: date-time */
            revokedTime: string | null;
        };
        McpRevoke: {
            /** Format: int32 */
            version: number;
        };
        Create: {
            scopeCode: string;
            name: string;
            apiCodes?: string[];
        };
        ApiResultCreated: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["Created"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        Created: {
            metadata: components["schemas"]["Metadata"];
            token: string;
        };
        Revoke: {
            /** Format: int32 */
            version: number;
        };
        JdbcSourceRevision: {
            /** Format: int32 */
            version: number;
        };
        ApiResultSysAsyncTask: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["SysAsyncTask"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        SysAsyncTask: {
            /** Format: int64 */
            taskId?: number;
            taskType?: string;
            taskName?: string;
            status?: string;
            /** Format: int32 */
            progress?: number;
            paramsJson?: string;
            /** Format: int64 */
            resultFileId?: number;
            resultFileName?: string;
            failureReason?: string;
            operator?: string;
            /** Format: date-time */
            startedTime?: string;
            /** Format: date-time */
            finishedTime?: string;
            /** Format: date-time */
            createdTime?: string;
            /** Format: date-time */
            updatedTime?: string;
            /** Format: date */
            bizDate?: string;
            sourceSystem?: string;
            traceId?: string;
            idempotentKey?: string;
            archivedFlag?: boolean;
            /** Format: date-time */
            archivedTime?: string;
        };
        HttpConnectionRevision: {
            /** Format: int32 */
            version: number;
        };
        DictItemSortEntry: {
            /** Format: int64 */
            dictItemId: number;
            /** Format: int32 */
            sortNo: number;
            /** Format: int32 */
            version: number;
        };
        DictItemSortRequest: {
            dictCode: string;
            items: components["schemas"]["DictItemSortEntry"][];
        };
        DictItemBatchStatusRequest: {
            items: components["schemas"]["Item"][];
            /** Format: int32 */
            status: number;
        };
        ApiResultDictImportResult: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["DictImportResult"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        DictImportResult: {
            /** Format: int32 */
            createdTypes?: number;
            /** Format: int32 */
            updatedTypes?: number;
            /** Format: int32 */
            createdItems?: number;
            /** Format: int32 */
            updatedItems?: number;
            /** Format: int32 */
            skippedRows?: number;
            errors?: string[];
        };
        ApiResultCodePreviewResponse: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["CodePreviewResponse"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        CodePreviewResponse: {
            ruleCode?: string;
            sequenceKey?: string;
            /** Format: int64 */
            nextValue?: number;
            code?: string;
        };
        AsyncTaskRequest: {
            taskType: string;
            taskName: string;
            paramsJson?: string;
            idempotentKey?: string;
            remark?: string;
        };
        ApiResultSysFile: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["SysFile"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        SysFile: {
            /** Format: int64 */
            fileId?: number;
            originalName?: string;
            objectName?: string;
            bucketName?: string;
            contentType?: string;
            /** Format: int64 */
            fileSize?: number;
            fileGroup?: string;
            uploader?: string;
            remark?: string;
            /** Format: date-time */
            createdTime?: string;
            /** Format: date */
            bizDate?: string;
            sourceSystem?: string;
            traceId?: string;
            idempotentKey?: string;
            archivedFlag?: boolean;
            /** Format: date-time */
            archivedTime?: string;
            expiredFlag?: boolean;
            /** Format: date-time */
            expiredTime?: string;
        };
        /** @description 标准批量操作 ID 请求，单次最多 1000 条 */
        BatchIdsRequest: {
            /**
             * @description 待操作的资源 ID 列表
             * @example [
             *       1,
             *       2,
             *       3
             *     ]
             */
            ids: number[];
        };
        ApiResultDashboardOverview: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["DashboardOverview"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        DashboardMetric: {
            key?: string;
            name?: string;
            group?: string;
            value?: number;
            unit?: string;
            text?: string;
            tone?: string;
        };
        DashboardOverview: {
            /** Format: date-time */
            snapshotTime?: string;
            snapshotStale?: boolean;
            metrics?: components["schemas"]["DashboardMetric"][];
            alerts?: string[];
            migrationVersions?: components["schemas"]["EnvironmentMigrationVersions"];
        };
        EnvironmentMigrationTrack: {
            name?: string;
            historyTable?: string;
            latestVersion?: string;
            latestDescription?: string;
            installedOn?: string;
            /** Format: int32 */
            appliedCount?: number;
            available?: boolean;
            message?: string;
        };
        EnvironmentMigrationVersions: {
            foundation?: components["schemas"]["EnvironmentMigrationTrack"];
            business?: components["schemas"]["EnvironmentMigrationTrack"];
        };
        ApiResultTokenResponse: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["TokenResponse"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        TokenResponse: {
            token: string;
            /** Format: date-time */
            expiresAt: string;
            /** Format: date-time */
            refreshExpiresAt: string;
        };
        ChangePasswordRequest: {
            oldPassword: string;
            newPassword: string;
        };
        LoginRequest: {
            username: string;
            password: string;
        };
        ApiResultLoginResponse: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["LoginResponse"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        LoginResponse: {
            token: string;
            /** Format: date-time */
            expiresAt: string;
            /** Format: date-time */
            refreshExpiresAt: string;
            /** Format: int64 */
            userId: number;
            username: string;
            realName: string;
            roles: components["schemas"]["SysRole"][];
            menus: components["schemas"]["SysMenu"][];
            permissions: string[];
        };
        ApiResultPageResultUserResponse: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultUserResponse"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultUserResponse: {
            records: components["schemas"]["UserResponse"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        ApiResultListSysRole: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["SysRole"][];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        ApiResultPageResultSysRole: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultSysRole"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultSysRole: {
            records: components["schemas"]["SysRole"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        ApiResultListLong: {
            /** Format: int32 */
            code: number;
            message: string;
            data: number[];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        ApiResultListSysMenu: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["SysMenu"][];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        ApiResultMcpStatus: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["McpStatus"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        McpStatus: {
            enabled: boolean;
            /** Format: int32 */
            version: number;
            /** @description 当前环境是否提供后端 MCP 管理，与接入开关无关 */
            backendAvailable: boolean;
        };
        ApiResultPageResultMcpToken: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultMcpToken"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultMcpToken: {
            records: components["schemas"]["McpToken"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        ApiResultPageResultMcpCall: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultMcpCall"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        McpCall: {
            /** Format: date-time */
            calledAt: string;
            caller: string;
            tool: string;
            result: string;
        };
        PageResultMcpCall: {
            records: components["schemas"]["McpCall"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        ApiResultPageResultMetadata: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultMetadata"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultMetadata: {
            records: components["schemas"]["Metadata"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        ApiResultListScope: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["Scope"][];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        Scope: {
            scopeCode: string;
            name: string;
            description: string;
        };
        Api: {
            apiCode: string;
            scopeCode: string;
            name: string;
            method: string;
            path: string;
        };
        ApiResultListApi: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["Api"][];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        ApiResultLifecycleOverviewResponse: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["LifecycleOverviewResponse"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        CleanupJob: {
            /** Format: int64 */
            jobId?: number;
            jobName?: string;
            jobType?: string;
            label?: string;
            purpose?: string;
            cronExpression?: string;
            available?: boolean;
            enabled?: boolean;
        };
        LifecycleOverviewResponse: {
            summary?: components["schemas"]["Summary"];
            policies?: components["schemas"]["Policy"][];
            jobs?: components["schemas"]["CleanupJob"][];
        };
        Policy: {
            policyCode?: string;
            label?: string;
            targetDescription?: string;
            effectDescription?: string;
            /** Format: int32 */
            retentionDays?: number;
            jobType?: string;
            latestStatus?: string;
            latestTargetName?: string;
            /** Format: int64 */
            latestAffectedRows?: number;
            /** Format: date-time */
            latestStartedTime?: string;
        };
        Summary: {
            /** Format: int32 */
            policyCount?: number;
            /** Format: int32 */
            enabledJobCount?: number;
            /** Format: int32 */
            totalJobCount?: number;
            /** Format: int32 */
            policiesWithHistoryCount?: number;
            /** Format: int32 */
            latestFailureCount?: number;
            /** Format: date-time */
            latestExecutionTime?: string;
        };
        ApiResultPageResultSysLifecycleCleanupLog: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultSysLifecycleCleanupLog"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultSysLifecycleCleanupLog: {
            records: components["schemas"]["SysLifecycleCleanupLog"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        SysLifecycleCleanupLog: {
            /** Format: int64 */
            cleanupId?: number;
            policyCode?: string;
            targetName?: string;
            /** Format: int32 */
            retentionDays?: number;
            /** Format: date-time */
            cutoffTime?: string;
            /** Format: int64 */
            affectedRows?: number;
            status?: string;
            message?: string;
            /** Format: date-time */
            startedTime?: string;
            /** Format: date-time */
            finishedTime?: string;
            /** Format: int64 */
            durationMs?: number;
            operator?: string;
            /** Format: date-time */
            createdTime?: string;
            /** Format: date */
            bizDate?: string;
            sourceSystem?: string;
            traceId?: string;
            idempotentKey?: string;
            archivedFlag?: boolean;
            /** Format: date-time */
            archivedTime?: string;
        };
        ApiResultPageResultSysJob: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultSysJob"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultSysJob: {
            records: components["schemas"]["SysJob"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        ApiResultPageResultSysJobLog: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultSysJobLog"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultSysJobLog: {
            records: components["schemas"]["SysJobLog"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        SysJobLog: {
            /** Format: int64 */
            logId?: number;
            /** Format: int64 */
            jobId?: number;
            jobName?: string;
            jobGroup?: string;
            status?: string;
            message?: string;
            /** Format: date-time */
            startedTime?: string;
            /** Format: date-time */
            finishedTime?: string;
            /** Format: int64 */
            durationMs?: number;
            exceptionText?: string;
            /** Format: date-time */
            createdTime?: string;
            /** Format: date */
            bizDate?: string;
            sourceSystem?: string;
            traceId?: string;
            idempotentKey?: string;
            archivedFlag?: boolean;
            /** Format: date-time */
            archivedTime?: string;
        };
        ApiResultListJobHandlerOption: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["JobHandlerOption"][];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        JobHandlerOption: {
            type?: string;
            label?: string;
            source?: string;
        };
        ApiResultPageResultJdbcSourceView: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultJdbcSourceView"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultJdbcSourceView: {
            records: components["schemas"]["JdbcSourceView"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        ApiResultPageResultHttpConnectionView: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultHttpConnectionView"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultHttpConnectionView: {
            records: components["schemas"]["HttpConnectionView"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        ApiResultListDictItemResponse: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["DictItemResponse"][];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        DictItemResponse: {
            dictCode: string;
            label: string;
            value: string;
            tagType: string | null;
            /** Format: int32 */
            sortNo: number;
        };
        ApiResultPageResultSysDictType: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultSysDictType"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultSysDictType: {
            records: components["schemas"]["SysDictType"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        ApiResultListDictObjectUsageResponse: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["DictObjectUsageResponse"][];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        DictObjectUsageResponse: {
            /**
             * Format: int64
             * @description 已编译字段为 null，开发环境中的补充草稿字段为草稿标识
             */
            draftId: number | null;
            objectCode: string;
            objectName: string;
            tableName: string;
            fieldCode: string;
            fieldName: string;
        };
        ApiResultDictDisableImpactResponse: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["DictDisableImpactResponse"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        DictDisableImpactResponse: {
            dictCode: string;
            dictName: string;
            /** Format: int64 */
            activeItemCount: number;
            /** Format: int64 */
            totalItemCount: number;
            /** Format: int64 */
            knownUsageCount: number;
        };
        ApiResultPageResultSysDictChangeLog: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultSysDictChangeLog"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultSysDictChangeLog: {
            records: components["schemas"]["SysDictChangeLog"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        SysDictChangeLog: {
            /** Format: int64 */
            logId?: number;
            dictCode?: string;
            targetType?: string;
            /** Format: int64 */
            targetId?: number;
            actionType?: string;
            beforeJson?: string;
            afterJson?: string;
            operator?: string;
            /** Format: date-time */
            createdTime?: string;
        };
        ApiResultMapStringListDictItemResponse: {
            /** Format: int32 */
            code: number;
            message: string;
            data: {
                [key: string]: components["schemas"]["DictItemResponse"][];
            };
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        ApiResultListSysDictItem: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["SysDictItem"][];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        ApiResultListSysDept: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["SysDept"][];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        ApiResultPageResultSysConfig: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultSysConfig"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultSysConfig: {
            records: components["schemas"]["SysConfig"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        ApiResultString: {
            /** Format: int32 */
            code: number;
            message: string;
            data: string | null;
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        ApiResultPageResultSysCodeRule: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultSysCodeRule"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultSysCodeRule: {
            records: components["schemas"]["SysCodeRule"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        ApiResultPageResultSysAsyncTask: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultSysAsyncTask"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultSysAsyncTask: {
            records: components["schemas"]["SysAsyncTask"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        ApiResultPageResultSysAsyncTaskLog: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultSysAsyncTaskLog"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultSysAsyncTaskLog: {
            records: components["schemas"]["SysAsyncTaskLog"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        SysAsyncTaskLog: {
            /** Format: int64 */
            logId?: number;
            /** Format: int64 */
            taskId?: number;
            logLevel?: string;
            message?: string;
            /** Format: date-time */
            createdTime?: string;
            /** Format: date */
            bizDate?: string;
            sourceSystem?: string;
            traceId?: string;
            idempotentKey?: string;
            archivedFlag?: boolean;
            /** Format: date-time */
            archivedTime?: string;
        };
        ApiResultPageResultSysOperationLog: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultSysOperationLog"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultSysOperationLog: {
            records: components["schemas"]["SysOperationLog"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        SysOperationLog: {
            /** Format: int64 */
            logId?: number;
            username?: string;
            operationType?: string;
            requestMethod?: string;
            requestPath?: string;
            queryString?: string;
            requestContentType?: string;
            requestBody?: string;
            /** Format: int32 */
            statusCode?: number;
            /** Format: int64 */
            durationMs?: number;
            ipAddress?: string;
            message?: string;
            /** Format: date-time */
            createdTime?: string;
            /** Format: date */
            bizDate?: string;
            sourceSystem?: string;
            traceId?: string;
            idempotentKey?: string;
            archivedFlag?: boolean;
            /** Format: date-time */
            archivedTime?: string;
        };
        ApiResultPageResultSysLoginLog: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultSysLoginLog"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultSysLoginLog: {
            records: components["schemas"]["SysLoginLog"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        SysLoginLog: {
            /** Format: int64 */
            logId?: number;
            username?: string;
            successFlag?: boolean;
            ipAddress?: string;
            userAgent?: string;
            message?: string;
            /** Format: date-time */
            createdTime?: string;
            /** Format: date */
            bizDate?: string;
            sourceSystem?: string;
            traceId?: string;
            idempotentKey?: string;
            archivedFlag?: boolean;
            /** Format: date-time */
            archivedTime?: string;
        };
        ApiResultPageResultSysApiLog: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultSysApiLog"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultSysApiLog: {
            records: components["schemas"]["SysApiLog"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        SysApiLog: {
            /** Format: int64 */
            logId?: number;
            username?: string;
            requestMethod?: string;
            requestPath?: string;
            queryString?: string;
            requestContentType?: string;
            requestBody?: string;
            /** Format: int32 */
            statusCode?: number;
            /** Format: int64 */
            durationMs?: number;
            ipAddress?: string;
            userAgent?: string;
            errorMessage?: string;
            /** Format: date-time */
            createdTime?: string;
            /** Format: date */
            bizDate?: string;
            sourceSystem?: string;
            traceId?: string;
            idempotentKey?: string;
            archivedFlag?: boolean;
            /** Format: date-time */
            archivedTime?: string;
        };
        ApiResultPageResultSysAuditLog: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultSysAuditLog"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultSysAuditLog: {
            records: components["schemas"]["SysAuditLog"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        SysAuditLog: {
            /** Format: int64 */
            auditId?: number;
            targetType?: string;
            targetId?: string;
            targetName?: string;
            actionType?: string;
            summary?: string;
            beforeJson?: string;
            afterJson?: string;
            operator?: string;
            ipAddress?: string;
            /** Format: date-time */
            createdTime?: string;
            /** Format: date */
            bizDate?: string;
            sourceSystem?: string;
            traceId?: string;
            idempotentKey?: string;
            archivedFlag?: boolean;
            /** Format: date-time */
            archivedTime?: string;
        };
        ApiResultPageResultSysFile: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["PageResultSysFile"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        PageResultSysFile: {
            records: components["schemas"]["SysFile"][];
            /** Format: int64 */
            total: number;
            /** Format: int64 */
            size: number;
            /** Format: int64 */
            current: number;
            /** Format: int64 */
            pages: number;
        };
        ApiResultRuntimeConnectionsOverview: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["RuntimeConnectionsOverview"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        RuntimeConnectionStatus: {
            id: string;
            name: string;
            /** @enum {string} */
            group: "FOUNDATION" | "INTEGRATION";
            /** @enum {string} */
            kind: "DATABASE" | "HTTP" | "MQTT" | "STORAGE" | "CUSTOM";
            /** @enum {string} */
            status: "UP" | "WARN" | "DOWN" | "UNKNOWN" | "UNCONFIGURED" | "DISABLED";
            message: string;
            /** Format: date-time */
            checkedAt: string | null;
            /** Format: date-time */
            lastSuccessAt: string | null;
            /** Format: int32 */
            staleAfterSeconds: number;
            /** Format: int64 */
            durationMillis: number | null;
            /** Format: int32 */
            consecutiveFailures: number;
            /** Format: date-time */
            lastCommunicationAt: string | null;
            /** @enum {string|null} */
            lastCommunicationStatus: "SUCCESS" | "FAILURE" | null;
        };
        RuntimeConnectionsOverview: {
            /** Format: date-time */
            generatedAt: string;
            /** Format: int32 */
            refreshAfterSeconds: number;
            items: components["schemas"]["RuntimeConnectionStatus"][];
        };
        ApiResultSessionResponse: {
            /** Format: int32 */
            code: number;
            message: string;
            data: components["schemas"]["SessionResponse"];
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
        SessionResponse: {
            /** Format: int64 */
            userId: number;
            username: string;
            realName: string;
            roles: components["schemas"]["SysRole"][];
            menus: components["schemas"]["SysMenu"][];
            permissions: string[];
        };
        AuthFailure: {
            /** Format: int32 */
            code: number;
            message: string;
            data: null;
            /** Format: date-time */
            timestamp?: string;
            traceId?: string | null;
        };
        /** @description username 必传，服务端保留原用户名。省略 roleIds 保留角色，空数组清空。 */
        UserUpdateRequest: {
            username: string;
            /** @description 省略或空白时保留密码，修改时为 8～72 个字符 */
            password?: string;
            realName: string;
            email?: string;
            phone?: string;
            /** Format: int32 */
            status?: number;
            remark?: string;
            /** Format: int64 */
            deptId?: number;
            roleIds?: number[];
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version: number;
        };
        JobUpdateRequest: {
            jobName: string;
            jobGroup?: string;
            /** @description SYSTEM 或 BUSINESS，忽略大小写。创建时默认 BUSINESS，更新省略时保留原值。 */
            jobScope?: string;
            /** @description 省略 scheduleType 或使用 CRON 时须传有效的 Quartz 表达式 */
            cronExpression?: string;
            jobType?: string;
            jobData?: string;
            /**
             * @default FORBID
             * @enum {string}
             */
            concurrencyPolicy: "FORBID" | "ALLOW";
            /** Format: int32 */
            timeoutSeconds?: number;
            /**
             * Format: int32
             * @description 大于 0 时须使用 RETRY_THEN_FAIL
             */
            maxRetries?: number;
            /** Format: int32 */
            retryIntervalSeconds?: number;
            idempotencyKeyExpression?: string;
            /**
             * @default FAIL_AND_RECORD
             * @enum {string}
             */
            failureStrategy: "FAIL_AND_RECORD" | "RETRY_THEN_FAIL";
            paramsSchemaJson?: string;
            /** Format: int32 */
            status?: number;
            remark?: string;
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version: number;
            /**
             * @description CRON（省略时默认）或 INTERVAL
             * @default CRON
             * @enum {string}
             */
            scheduleType: "CRON" | "INTERVAL";
            /**
             * Format: int32
             * @description INTERVAL 时必填，100～86400000 毫秒。小于 1000 时要求 SUMMARY、禁止并发、零重试。
             */
            intervalMillis?: number;
            /**
             * @description ALL（省略时默认）或 SUMMARY；亚秒任务须 SUMMARY
             * @default ALL
             * @enum {string}
             */
            logPolicy: "ALL" | "SUMMARY";
            /**
             * Format: int32
             * @description SUMMARY 汇总窗口，10～3600 秒，默认60
             */
            logSummarySeconds?: number;
        };
        ConfigUpdateRequest: {
            configKey: string;
            configValue: string;
            configType?: string;
            configGroup?: string;
            configScope?: string;
            editable?: boolean;
            sensitiveFlag?: boolean;
            remark?: string;
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version: number;
        };
        CodeRuleUpdateRequest: {
            ruleCode?: string;
            ruleName: string;
            prefix?: string;
            datePattern?: string;
            separator?: string;
            /** Format: int32 */
            sequenceLength?: number;
            /** Format: int64 */
            sequenceStart?: number;
            /** Format: int64 */
            sequenceStep?: number;
            resetScope?: string;
            /** Format: int32 */
            status?: number;
            remark?: string;
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version: number;
        };
        DictItemUpdateRequest: {
            dictCode: string;
            itemLabel: string;
            itemValue: string;
            tagType?: string;
            /** Format: int32 */
            sortNo?: number;
            /** Format: int32 */
            status?: number;
            remark?: string;
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version: number;
        };
        DictTypeUpdateRequest: {
            dictCode: string;
            dictName: string;
            dictScope?: string;
            /** Format: int32 */
            status?: number;
            remark?: string;
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version: number;
        };
        RoleUpdateRequest: {
            roleCode: string;
            roleName: string;
            /** Format: int32 */
            status?: number;
            remark?: string;
            menuIds?: number[];
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version: number;
        };
        MenuUpdateRequest: {
            /** Format: int64 */
            parentId?: number;
            menuName: string;
            menuType: string;
            path?: string;
            component?: string;
            /** @enum {string} */
            terminalType?: "PC" | "MOBILE" | "OT";
            externalUrl?: string;
            permission?: string;
            icon?: string;
            /** Format: int32 */
            sortNo?: number;
            visible?: boolean;
            /** Format: int32 */
            status?: number;
            remark?: string;
            syncParentRoleAssignments?: boolean;
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version: number;
        };
        DeptUpdateRequest: {
            /** Format: int64 */
            parentId?: number;
            deptCode: string;
            deptName: string;
            leader?: string;
            phone?: string;
            email?: string;
            /** Format: int32 */
            sortNo?: number;
            /** Format: int32 */
            status?: number;
            remark?: string;
            /**
             * Format: int32
             * @description 修改时必填，使用查询响应中的当前版本
             * @example 1
             */
            version: number;
        };
        /** @description 编码不可变，必须与路径 code 一致。version 使用读取时的版本。 */
        JdbcSourceUpdateRequest: {
            code: string;
            name: string;
            /** @description 使用已注册的驱动类型，空白基座支持 MYSQL */
            type: string;
            host: string;
            /** Format: int32 */
            port: number;
            database: string;
            username: string;
            /** @description 变更连接目标或账号时必须重填，否则省略或空串沿用原密码。新值非空白且不超过 128 字节。 */
            password?: string;
            enabled: boolean;
            /** Format: int32 */
            version: number;
        };
        /** @description 编码不可变，必须与路径 code 一致。version 使用读取时的版本。 */
        HttpConnectionUpdateRequest: {
            code: string;
            name: string;
            enabled: boolean;
            /**
             * Format: int32
             * @description 连接超时不得大于总超时 timeoutMs
             */
            connectTimeoutMs: number;
            /** Format: int32 */
            timeoutMs: number;
            /** Format: int32 */
            maxConcurrency: number;
            /** Format: int32 */
            maxResponseBytes: number;
            /** Format: int32 */
            version: number;
        };
        ApiResultBootstrapModules: {
            /** Format: int32 */
            code: number;
            message: string;
            data: {
                name: string;
                baseline: string;
                modules: string[];
            };
            /** Format: date-time */
            timestamp: string;
            traceId: string | null;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                userId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultUserResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    update: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                userId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UserUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultUserResponse"];
                };
            };
            /** @description 缺少 version 或传入 null 时业务码为 400。密码不符合要求、部门不可用或所选角色不存在，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 用户不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    delete: {
        parameters: {
            query: {
                version: number;
            };
            header?: never;
            path: {
                userId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 记录已删除或版本冲突，业务码 40900。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    roles: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                userId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultListSysRole"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    assignRoles: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                userId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["IdListRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultUserResponse"];
                };
            };
            /** @description 所选角色不存在，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 用户不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    get_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roleId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysRole"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    update_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roleId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RoleUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysRole"];
                };
            };
            /** @description 缺少 version 或传入 null 时业务码为 400。所选菜单不存在，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 角色不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。角色编码触发唯一约束时业务码为 40002。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    delete_1: {
        parameters: {
            query: {
                version: number;
            };
            header?: never;
            path: {
                roleId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 记录已删除或版本冲突，业务码 40900。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    assignMenus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roleId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["IdListRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysRole"];
                };
            };
            /** @description 所选菜单不存在，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 角色不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    get_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                menuId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysMenu"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    update_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                menuId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MenuUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysMenu"];
                };
            };
            /** @description 缺少 version 或传入 null 时业务码为 400。上级菜单无效、终端类型不匹配、页面或组件重复，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 菜单不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    delete_2: {
        parameters: {
            query: {
                version: number;
            };
            header?: never;
            path: {
                menuId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 记录已删除或版本冲突，业务码 40900。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_mcp_access: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["McpAccess"];
            };
        };
        responses: {
            /** @description 最新接入状态 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultMcpAccess"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 开关版本冲突，业务码 40900。请刷新后核对。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_long_token_authorization_update: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                scopeCode: string;
                tokenId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Authorization"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultMetadata"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 凭据不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 凭据已停用或凭据版本、授权版本已变化，业务码 40900。请刷新后核对。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    get_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                jobId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysJob"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    update_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                jobId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["JobUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysJob"];
                };
            };
            /** @description 缺少 version 或传入 null 时业务码为 400。并发策略、任务范围、失败策略或超时重试设置无效，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 定时任务不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。修改受保护任务的编码或 Handler 也会返回 40900。同一组内的任务名称触发唯一约束时业务码为 40002。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    delete_3: {
        parameters: {
            query: {
                version: number;
            };
            header?: never;
            path: {
                jobId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 记录已删除或版本冲突，业务码 40900。内置或向导生成的任务也禁止删除，业务码 40900。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_jdbc_source_update: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["JdbcSourceUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultJdbcSourceView"];
                };
            };
            /** @description 缺少 version、修改编码或连接参数无效，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description JDBC 数据源不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description JDBC 数据源配置无法读取，业务码 500。凭据加解密不可用，业务码 500。 */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_jdbc_source_delete: {
        parameters: {
            query: {
                version: number;
            };
            header?: never;
            path: {
                code: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description JDBC 数据源不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description JDBC 数据源仍启用或版本已变化，业务码 40900。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description JDBC 数据源配置无法读取，业务码 500。 */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_jdbc_source_enabled: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["JdbcSourceToggle"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultJdbcSourceView"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description JDBC 数据源不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description JDBC 数据源配置无法读取，业务码 500。凭据加解密不可用，业务码 500。 */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_http_connection_update: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["HttpConnectionUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultHttpConnectionView"];
                };
            };
            /** @description 缺少 version、修改编码或连接参数无效，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description HTTP 连接不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description HTTP 连接配置无法读取，业务码 500。启用时未绑定有效目标或认证配置，业务码 500。 */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_http_connection_delete: {
        parameters: {
            query: {
                version: number;
            };
            header?: never;
            path: {
                code: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description HTTP 连接不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description HTTP 连接仍启用或版本已变化，业务码 40900。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description HTTP 连接配置无法读取，业务码 500。 */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_http_connection_enabled: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["HttpConnectionToggle"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultHttpConnectionView"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description HTTP 连接不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description HTTP 连接配置无法读取，业务码 500。启用时未绑定有效目标或认证配置，业务码 500。 */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    type: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                dictTypeId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysDictType"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    updateType: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                dictTypeId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DictTypeUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysDictType"];
                };
            };
            /** @description 缺少 version 或传入 null 时业务码为 400。字典编码重复或字典范围无效，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 字典类型不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。字典编码触发唯一约束时业务码为 40002。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    deleteType: {
        parameters: {
            query: {
                version: number;
            };
            header?: never;
            path: {
                dictTypeId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 内置字典数据禁止删除，业务码 400。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 记录已删除或版本冲突，业务码 40900。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    updateItem: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                dictItemId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DictItemUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysDictItem"];
                };
            };
            /** @description 缺少 version 或传入 null 时业务码为 400。字典不存在、同一字典内选项值重复或标签类型无效，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 字典项不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。同一字典内的选项值触发唯一约束时业务码为 40002。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    deleteItem: {
        parameters: {
            query: {
                version: number;
            };
            header?: never;
            path: {
                dictItemId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 内置字典数据禁止删除，业务码 400。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 记录已删除或版本冲突，业务码 40900。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    get_4: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                deptId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysDept"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    update_4: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                deptId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DeptUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysDept"];
                };
            };
            /** @description 缺少 version 或传入 null 时业务码为 400。部门编码重复或上级部门无效，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 部门不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。部门编码触发唯一约束时业务码为 40002。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    delete_4: {
        parameters: {
            query: {
                version: number;
            };
            header?: never;
            path: {
                deptId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 部门或其子部门仍有用户，业务码 400。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 记录已删除或版本冲突，业务码 40900。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    get_5: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                configId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysConfig"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    update_5: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                configId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConfigUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysConfig"];
                };
            };
            /** @description 缺少 version 或传入 null 时业务码为 400。参数不可编辑、使用专用连接参数键或参数范围无效，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 系统参数不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。参数键触发唯一约束时业务码为 40002。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    delete_5: {
        parameters: {
            query: {
                version: number;
            };
            header?: never;
            path: {
                configId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 专用连接参数或不可编辑参数禁止通过本接口删除，业务码 400。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 记录已删除或版本冲突，业务码 40900。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    get_6: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                ruleId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysCodeRule"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    update_6: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                ruleId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CodeRuleUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysCodeRule"];
                };
            };
            /** @description 缺少 version 或传入 null 时业务码为 400。修改规则编码或重置周期无效，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 编码规则不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    delete_6: {
        parameters: {
            query: {
                version: number;
            };
            header?: never;
            path: {
                ruleId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 记录已删除或版本冲突，业务码 40900。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    page: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                /** @description 仅指定 sortBy 时生效，省略方向时按 ASC 排序 */
                sortOrder?: "ASC" | "DESC";
                keyword?: string;
                /** @description 可排序字段 */
                sortBy?: "userId" | "username" | "realName" | "deptId" | "status" | "lastLoginTime" | "createdTime" | "updatedTime" | "version";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultUserResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    create: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UserRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultUserResponse"];
                };
            };
            /** @description 密码不符合要求、部门不可用或所选角色不存在，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 用户名触发唯一约束时业务码为 40002。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    resetPassword: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                userId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ResetPasswordRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultUserResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 用户不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    batchDelete: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BatchVersionedIdsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 编号重复时业务码为 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 任一记录已删除或版本冲突，业务码 40900，整批回滚。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    page_1: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                /** @description 仅指定 sortBy 时生效，省略方向时按 ASC 排序 */
                sortOrder?: "ASC" | "DESC";
                keyword?: string;
                /** @description 可排序字段 */
                sortBy?: "roleId" | "roleCode" | "roleName" | "status" | "createdTime" | "updatedTime" | "version";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultSysRole"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    create_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RoleRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysRole"];
                };
            };
            /** @description 所选菜单不存在，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 角色编码触发唯一约束时业务码为 40002。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    batchDelete_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BatchVersionedIdsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 编号重复时业务码为 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 任一记录已删除或版本冲突，业务码 40900，整批回滚。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    list: {
        parameters: {
            query?: {
                keyword?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultListSysMenu"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    create_2: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MenuRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysMenu"];
                };
            };
            /** @description 上级菜单无效、终端类型不匹配、页面或组件重复，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    batchDelete_2: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BatchVersionedIdsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 编号重复时业务码为 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 任一记录已删除或版本冲突，业务码 40900，整批回滚。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_mcp_tokens: {
        parameters: {
            query?: {
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultMcpToken"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_mcp_issue: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["McpIssue"];
            };
        };
        responses: {
            /** @description 令牌及元数据 */
            200: {
                headers: {
                    "Cache-Control"?: "no-store";
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultMcpIssued"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_mcp_revoke: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tokenId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["McpRevoke"];
            };
        };
        responses: {
            /** @description 撤销成功 */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 令牌不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 令牌已撤销或版本冲突，业务码 40900。请刷新后核对。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_long_token_page: {
        parameters: {
            query: {
                scopeCode: string;
                page?: number;
                size?: number;
                keyword?: string;
                enabled?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultMetadata"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_long_token_create: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Create"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    "Cache-Control"?: "no-store";
                    Pragma?: "no-cache";
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultCreated"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 授权记录冲突，业务码 40900。请重新查询并核对。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_long_token_revoke: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                scopeCode: string;
                tokenId: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Revoke"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 凭据已停用或版本已变化，业务码 40900。请刷新后核对。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    page_2: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                keyword?: string;
                jobScope?: string;
                sourceType?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultSysJob"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    create_3: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["JobRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysJob"];
                };
            };
            /** @description 并发策略、任务范围、失败策略或超时重试设置无效，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 同一组内的任务名称触发唯一约束时业务码为 40002。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    runNow: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                jobId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 定时任务不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    resume: {
        parameters: {
            query: {
                version: number;
            };
            header?: never;
            path: {
                jobId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysJob"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 定时任务不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    pause: {
        parameters: {
            query: {
                version: number;
            };
            header?: never;
            path: {
                jobId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysJob"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 定时任务不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    batchDelete_3: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BatchVersionedIdsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 编号重复时业务码为 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 任一记录已删除或版本冲突，业务码 40900，整批回滚。内置或向导生成的任务也禁止删除，业务码 40900。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_jdbc_source_page: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                keyword?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultJdbcSourceView"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description JDBC 数据源配置无法读取，业务码 500。 */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_jdbc_source_create: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["JdbcSourceWrite"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultJdbcSourceView"];
                };
            };
            /** @description 新增时指定非空 version 或连接参数无效，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description JDBC 数据源编码已存在，业务码 40900。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 凭据加解密不可用，业务码 500。 */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_jdbc_source_test: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["JdbcSourceRevision"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 编码格式错误或连接测试失败，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description JDBC 数据源不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description JDBC 数据源配置无法读取，业务码 500。连接测试繁忙或探测条件不具备时也会返回业务码 500。 */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    create_4: {
        parameters: {
            query?: {
                /** @description 仅支持覆盖的导入资源可用 OVERWRITE */
                mode?: "INSERT_ONLY" | "OVERWRITE";
            };
            header?: never;
            path: {
                resource: string;
            };
            cookie?: never;
        };
        /** @description 选择非空文件，扩展名须与已注册的导入资源一致。可选查询参数也可作为同名表单字段提交。 */
        requestBody: {
            content: {
                "multipart/form-data": {
                    /** Format: binary */
                    file: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysAsyncTask"];
                };
            };
            /** @description 文件为空、扩展名不符、文件过大或资源不支持覆盖导入，业务码 400。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 未注册该导入资源，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    cancel: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                resource: string;
                taskId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysAsyncTask"];
                };
            };
            /** @description 任务已不处于可取消状态，业务码 400。请重新查询任务状态。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 导入资源或任务不存在，或任务不属于该资源，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_http_connection_page: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                keyword?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultHttpConnectionView"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description HTTP 连接配置无法读取，业务码 500。 */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_http_connection_create: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["HttpConnectionWrite"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultHttpConnectionView"];
                };
            };
            /** @description 新增时指定非空 version 或连接参数无效，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description HTTP 连接编码已存在，业务码 40900。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 启用时未绑定有效目标或认证配置，业务码 500。 */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_http_connection_test: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                code: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["HttpConnectionRevision"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 编码格式错误或连接测试失败，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description HTTP 连接不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description HTTP 连接配置无法读取，业务码 500。连接测试繁忙或探测条件不具备时也会返回业务码 500。 */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    types: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                /** @description 仅指定 sortBy 时生效，省略方向时按 ASC 排序 */
                sortOrder?: "ASC" | "DESC";
                keyword?: string;
                status?: number;
                scope?: string;
                /** @description 可排序字段 */
                sortBy?: "dictTypeId" | "dictCode" | "dictName" | "dictScope" | "status" | "builtinFlag" | "createdTime" | "updatedTime" | "version";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultSysDictType"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    createType: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DictTypeRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysDictType"];
                };
            };
            /** @description 字典编码重复或字典范围无效，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 字典编码触发唯一约束时业务码为 40002。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    batchDeleteTypes: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BatchVersionedIdsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 编号重复时业务码为 400。字段校验失败时业务码为 40001。内置字典数据禁止删除，业务码 400。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 任一记录已删除或版本冲突，业务码 40900，整批回滚。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    refresh: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    batch: {
        parameters: {
            query: {
                codes: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultMapStringListDictItemResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    createItem: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DictItemRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysDictItem"];
                };
            };
            /** @description 字典不存在、同一字典内选项值重复或标签类型无效，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 同一字典内的选项值触发唯一约束时业务码为 40002。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    sortItems: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DictItemSortRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 字典不存在、选项不存在或不属于该字典时业务码为 400。排序字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 版本冲突，业务码 40900。请重新读取并核对后再提交。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    batchItemStatus: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DictItemBatchStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 编号重复时业务码为 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 任一记录已删除或版本冲突，业务码 40900，整批回滚。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    batchDeleteItems: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BatchVersionedIdsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 编号重复时业务码为 400。字段校验失败时业务码为 40001。内置字典数据禁止删除，业务码 400。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 任一记录已删除或版本冲突，业务码 40900，整批回滚。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    importCsv: {
        parameters: {
            query?: {
                overwrite?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 选择非空字典 CSV 文件。可选查询参数也可作为同名表单字段提交。 */
        requestBody: {
            content: {
                "multipart/form-data": {
                    /** Format: binary */
                    file: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultDictImportResult"];
                };
            };
            /** @description 文件为空或字典 CSV 解析失败，业务码 400。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    list_1: {
        parameters: {
            query?: {
                keyword?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultListSysDept"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    create_5: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DeptRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysDept"];
                };
            };
            /** @description 部门编码重复或上级部门无效，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 部门编码触发唯一约束时业务码为 40002。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    batchDelete_4: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BatchVersionedIdsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 编号重复时业务码为 400。字段校验失败时业务码为 40001。部门或其子部门仍有用户，业务码 400。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 任一记录已删除或版本冲突，业务码 40900，整批回滚。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    page_3: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                /** @description 仅指定 sortBy 时生效，省略方向时按 ASC 排序 */
                sortOrder?: "ASC" | "DESC";
                keyword?: string;
                group?: string;
                scope?: string;
                /** @description 可排序字段 */
                sortBy?: "configId" | "configKey" | "configGroup" | "configScope" | "configType" | "editable" | "version" | "createdTime" | "updatedTime";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultSysConfig"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    create_6: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConfigRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysConfig"];
                };
            };
            /** @description 使用专用连接参数键或参数范围无效，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 参数键触发唯一约束时业务码为 40002。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    refresh_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    batchDelete_5: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BatchVersionedIdsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 编号重复时业务码为 400。字段校验失败时业务码为 40001。专用连接参数或不可编辑参数禁止通过本接口删除，业务码 400。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 任一记录已删除或版本冲突，业务码 40900，整批回滚。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    page_4: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                /** @description 仅指定 sortBy 时生效，省略方向时按 ASC 排序 */
                sortOrder?: "ASC" | "DESC";
                keyword?: string;
                status?: number;
                /** @description 可排序字段 */
                sortBy?: "ruleId" | "ruleCode" | "ruleName" | "prefix" | "resetScope" | "status" | "createdTime" | "updatedTime" | "version";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultSysCodeRule"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    create_7: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CodeRuleRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysCodeRule"];
                };
            };
            /** @description 规则编码重复或重置周期无效，业务码 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 自动分配规则编码失败，业务码 40900。规则编码触发唯一约束时业务码为 40002。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    preview: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                ruleCode: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultCodePreviewResponse"];
                };
            };
            /** @description 编码规则不存在或已停用，业务码 400。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    next: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                ruleCode: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultCodePreviewResponse"];
                };
            };
            /** @description 编码规则不存在或已停用，业务码 400。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 流水号分配冲突，业务码 40900。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    batchDelete_6: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BatchVersionedIdsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 编号重复时业务码为 400。字段校验失败时业务码为 40001。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 任一记录已删除或版本冲突，业务码 40900，整批回滚。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    page_5: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                keyword?: string;
                status?: string;
                taskType?: string;
                startTime?: string;
                endTime?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultSysAsyncTask"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    create_8: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AsyncTaskRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysAsyncTask"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 同一来源下的幂等键重复，业务码 40002。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    cancel_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                taskId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysAsyncTask"];
                };
            };
            /** @description 任务已不处于可取消状态，业务码 400。请重新查询任务状态。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 异步任务不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    page_6: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                keyword?: string;
                group?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultSysFile"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    upload: {
        parameters: {
            query?: {
                /** @description 去除首尾空白并转为小写后须符合 [a-z0-9][a-z0-9._-]{0,63}，手工上传禁用 exports、imports、attachments、generated */
                group?: string;
                remark?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** @description 选择非空文件，大小上限由手工上传配置决定。可选查询参数也可作为同名表单字段提交。 */
        requestBody: {
            content: {
                "multipart/form-data": {
                    /** Format: binary */
                    file: string;
                };
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysFile"];
                };
            };
            /** @description 文件为空、超过手工上传限制、分组受限或文件名、备注过长，业务码 400。 */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    batchDelete_7: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BatchIdsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 未过期的系统托管文件须从对应业务或任务入口管理，业务码 40900。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    refresh_2: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultDashboardOverview"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    refresh_3: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultTokenResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 原令牌缺失、无效或已撤销时业务码为 40102，超出刷新期限时为 40103。 */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    changePassword: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ChangePasswordRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 账号已发生变更，业务码 40900。请重新核对账号状态。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    logout: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    login: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LoginRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultLoginResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 账号或密码无效、账号停用时业务码为 401，账号锁定时为 40101。 */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    menuIds: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roleId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultListLong"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_mcp_state: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultMcpStatus"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_mcp_calls: {
        parameters: {
            query?: {
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultMcpCall"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_long_token_scopes: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultListScope"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    system_long_token_interfaces: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultListApi"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    overview: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultLifecycleOverviewResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    cleanupLogs: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                keyword?: string;
                policyCode?: string;
                targetName?: string;
                status?: string;
                startTime?: string;
                endTime?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultSysLifecycleCleanupLog"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    logs: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                startTime?: string;
                endTime?: string;
            };
            header?: never;
            path: {
                jobId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultSysJobLog"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    logs_1: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                jobId?: number;
                startTime?: string;
                endTime?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultSysJobLog"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    handlers: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultListJobHandlerOption"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    template: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                resource: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 格式由已注册的导入资源决定，默认为 UTF-8 CSV */
            200: {
                headers: {
                    /** @description attachment，包含附件文件名 */
                    "Content-Disposition"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "text/csv": string;
                    "*/*": string;
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 未注册该导入资源，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    task: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                resource: string;
                taskId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysAsyncTask"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 导入资源或任务不存在，或任务不属于该资源，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    result: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                resource: string;
                taskId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 仅有失败明细文件时可下载 UTF-8 CSV */
            200: {
                headers: {
                    /** @description attachment，包含附件文件名 */
                    "Content-Disposition"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "text/csv": string;
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 导入资源或任务不存在，或任务不属于该资源，业务码 404。结果文件不存在或已过期时也返回 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    items: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                dictCode: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultListDictItemResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    objectUsages: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                dictTypeId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultListDictObjectUsageResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 字典类型不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    disableImpact: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                dictTypeId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultDictDisableImpactResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 字典类型不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    template_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description UTF-8 CSV 附件 */
            200: {
                headers: {
                    /** @description attachment，包含附件文件名 */
                    "Content-Disposition"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "text/csv": string;
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    changeLogs: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                /** @description 仅指定 sortBy 时生效，省略方向时按 ASC 排序 */
                sortOrder?: "ASC" | "DESC";
                dictCode?: string;
                /** @description 可排序字段 */
                sortBy?: "logId" | "dictCode" | "targetType" | "actionType" | "createdTime";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultSysDictChangeLog"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    manageItems: {
        parameters: {
            query: {
                dictCode: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultListSysDictItem"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    export: {
        parameters: {
            query?: {
                dictCode?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description UTF-8 CSV 附件 */
            200: {
                headers: {
                    /** @description attachment，包含附件文件名 */
                    "Content-Disposition"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "text/csv": string;
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    tree: {
        parameters: {
            query?: {
                keyword?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultListSysDept"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    value: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                key: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultString"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    getByKey: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                key: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysConfig"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    get_34: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                taskId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSysAsyncTask"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 异步任务不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    logs_2: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                startTime?: string;
                endTime?: string;
            };
            header?: never;
            path: {
                taskId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultSysAsyncTaskLog"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    operationLogs: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                keyword?: string;
                operationType?: string;
                startTime?: string;
                endTime?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultSysOperationLog"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    loginLogs: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                keyword?: string;
                success?: boolean;
                startTime?: string;
                endTime?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultSysLoginLog"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    apiLogs: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                keyword?: string;
                statusCode?: number;
                startTime?: string;
                endTime?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultSysApiLog"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    page_34: {
        parameters: {
            query?: {
                page?: number;
                /** @description 每页条数，超过 100 时按上限返回 */
                size?: number;
                keyword?: string;
                targetType?: string;
                actionType?: string;
                operator?: string;
                startTime?: string;
                endTime?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultPageResultSysAuditLog"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    download: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                fileId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description 按文件记录的 Content-Type 返回附件，未记录时使用 application/octet-stream */
            200: {
                headers: {
                    /** @description attachment，包含附件文件名 */
                    "Content-Disposition"?: string;
                    [name: string]: unknown;
                };
                content: {
                    "application/octet-stream": string;
                    "*/*": string;
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 文件记录不存在或已过期，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    overview_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultDashboardOverview"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    getRuntimeConnections: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    "Cache-Control"?: "no-store";
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultRuntimeConnectionsOverview"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    modules: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultBootstrapModules"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    me: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultSessionResponse"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
    delete_34: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                fileId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Bad Request */
            400: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Unauthorized */
            401: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AuthFailure"];
                };
            };
            /** @description 缺少有效登录身份或接入授权。过滤器可直接拒绝请求，响应体不保证为 ApiResult。 */
            403: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": Record<string, never>;
                };
            };
            /** @description 文件记录不存在，业务码 404。 */
            404: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description 未过期的系统托管文件须从对应业务或任务入口管理，业务码 40900。 */
            409: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
            /** @description Internal Server Error */
            500: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ApiResultVoid"];
                };
            };
        };
    };
}
