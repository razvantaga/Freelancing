import Icon from '@/components/UI/Icon';
import PanelHeader from '@/components/common/admin/PanelHeader';
import { PERMISSIONS, ROLES } from '@/lib/adminData.jsx';

export default function RolesPermissions() {
    return (
        <section
            className="h-full min-w-0 border border-brand/10 bg-white text-brand"
            aria-labelledby="rolesPermissionsTitle"
        >
            <PanelHeader
                title="Roles & permissions"
                subtitle="Default access for each role"
                id="rolesPermissionsTitle"
            />

            <div className="overflow-x-auto">
                <table className="mb-0 dash-table w-full text-left align-middle text-sm [&_tbody_tr]:border-b [&_tbody_tr]:border-brand/10 [&_tbody_tr:last-child]:border-0 [&_td]:px-5 [&_td]:py-4 [&_th]:px-5 [&_th]:py-4 [&_th]:font-medium">
                    <caption className="sr-only">
                        Permission matrix by role
                    </caption>
                    <thead className="border-b border-brand/10 text-xs whitespace-nowrap text-brand-muted">
                        <tr>
                            <th scope="col">Permission</th>
                            {ROLES.map((role) => (
                                <th
                                    scope="col"
                                    className="text-center"
                                    key={role}
                                >
                                    {role}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {PERMISSIONS.map((permission) => (
                            <tr
                                className="transition-colors hover:bg-brand-background/70"
                                key={permission.name}
                            >
                                <th scope="row" className="text-sm font-normal">
                                    {permission.name}
                                </th>
                                {permission.access.map((allowed, index) => (
                                    <td
                                        className="text-center"
                                        key={ROLES[index] || index}
                                    >
                                        {allowed ? (
                                            <span className="inline-flex rounded-full bg-success/10 p-1 text-success">
                                                <Icon name="check" size={14} />
                                                <span className="sr-only">
                                                    Allowed
                                                </span>
                                            </span>
                                        ) : (
                                            <span className="inline-flex rounded-full bg-secondary/10 p-1 text-secondary">
                                                <Icon name="close" size={14} />
                                                <span className="sr-only">
                                                    Not allowed
                                                </span>
                                            </span>
                                        )}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
