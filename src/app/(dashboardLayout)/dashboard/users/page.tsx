import UsersFilter from "@/components/module/users/UsersFilter";
import UsersManagementHeader from "@/components/module/users/UsersManagementHeader";
import UsersTable from "@/components/module/users/UsersTable";
import { TableSkeleton } from "@/components/shared/TableSkeleton";
import { queryStringFormatter } from "@/lib/formatters";
import { getUsers } from "@/services/user/usersManagement";
import { Suspense } from "react";

const UsersManagementPage = async ({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
    const searchParamsObj = await searchParams;
    const queryString = queryStringFormatter(searchParamsObj);
    const usersResult = await getUsers(queryString);

    return (
        <div className="space-y-6">
            <UsersManagementHeader />
            <UsersFilter />

            <Suspense fallback={<TableSkeleton columns={3} rows={10} showActions={false} />}>
                <UsersTable users={usersResult?.data || []} />
            </Suspense>
        </div>
    );
};

export default UsersManagementPage;
