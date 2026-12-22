import Modal from '@/components/common/admin/Modal';
import PanelHeader from '@/components/common/admin/PanelHeader';
import Icon from '@/components/UI/Icon';
import { CUSTOMERS } from '@/lib/adminData.jsx';
import CustomerKpis from './CustomerKpis';
import CustomerOrders from './CustomerOrders';
import FavouriteProducts from './FavouriteProducts';
import SpendingChart from './SpendingChart';

const labelClass = 'mb-1.5 block text-sm font-medium text-brand';
const inputClass =
    'w-full border border-brand/15 bg-white px-3 py-2 text-brand outline-none placeholder:text-brand-muted/50 focus:border-brand';
const selectClass =
    'w-full appearance-none border border-brand/15 bg-white py-2 pr-10 pl-3 text-brand transition-colors outline-none focus:border-brand';

// Same segments as the ones used in the customers table.
const SEGMENTS = [...new Set(CUSTOMERS.map((customer) => customer.segment))];

// Add / edit customer dialog. customer is the table row (null when adding).
// The activity panels are demo data and only shown for existing customers.
export default function CustomerModal({ isOpen, customer, onClose }) {
    const isEditing = Boolean(customer);

    return (
        <Modal
            id="customerModal"
            isOpen={isOpen}
            onClose={onClose}
            title={isEditing ? 'Edit ' + customer.name : 'Add customer'}
            widthClassName={isEditing ? 'max-w-6xl' : 'max-w-2xl'}
            footer={
                <>
                    <button
                        type="button"
                        className="inline-flex items-center justify-center gap-2 border border-brand/15 bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-brand uppercase transition-colors hover:bg-brand-light/60 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        form="customerModalForm"
                        className="inline-flex items-center justify-center gap-2 border border-brand bg-brand px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50"
                    >
                        {isEditing ? (
                            <>
                                <Icon name="check" size={16} /> Save changes
                            </>
                        ) : (
                            <>
                                <Icon name="user-plus" size={16} /> Add customer
                            </>
                        )}
                    </button>
                </>
            }
        >
            {/* Saving is not wired to the backend yet, so submit stays on the page. */}
            <form
                id="customerModalForm"
                onSubmit={(event) => event.preventDefault()}
            >
                <div className="grid grid-cols-12 gap-6">
                    <div
                        className={
                            'col-span-12 grid content-start gap-6' +
                            (isEditing ? ' min-[1200px]:col-span-4' : '')
                        }
                    >
                        <section
                            className="min-w-0 border border-brand/10 bg-white text-brand"
                            aria-labelledby="customerProfileTitle"
                        >
                            <PanelHeader
                                title="Profile"
                                id="customerProfileTitle"
                            />
                            <div className="p-6">
                                <div className="mb-4">
                                    <label
                                        htmlFor="customerName"
                                        className={labelClass}
                                    >
                                        Full name
                                    </label>
                                    <input
                                        type="text"
                                        id="customerName"
                                        name="name"
                                        defaultValue={customer?.name ?? ''}
                                        placeholder="e.g. Maria Ionescu"
                                        className={inputClass}
                                    />
                                </div>
                                <div className="mb-4">
                                    <label
                                        htmlFor="customerEmail"
                                        className={labelClass}
                                    >
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="customerEmail"
                                        name="email"
                                        defaultValue={customer?.email ?? ''}
                                        placeholder="name@example.com"
                                        className={inputClass}
                                    />
                                </div>
                                <div className="mb-4">
                                    <label
                                        htmlFor="customerPhone"
                                        className={labelClass}
                                    >
                                        Phone
                                    </label>
                                    <input
                                        type="tel"
                                        id="customerPhone"
                                        name="phone"
                                        placeholder="+40 700 000 000"
                                        className={inputClass}
                                    />
                                </div>
                                <div className="mb-4">
                                    <label
                                        htmlFor="customerLocation"
                                        className={labelClass}
                                    >
                                        Location
                                    </label>
                                    <input
                                        type="text"
                                        id="customerLocation"
                                        name="location"
                                        defaultValue={customer?.location ?? ''}
                                        placeholder="City, country"
                                        className={inputClass}
                                    />
                                </div>
                                <label
                                    htmlFor="customerSegment"
                                    className={labelClass}
                                >
                                    Segment
                                </label>
                                <div className="relative mb-4">
                                    <select
                                        id="customerSegment"
                                        name="segment"
                                        defaultValue={customer?.segment ?? ''}
                                        className={selectClass}
                                    >
                                        <option value="" disabled>
                                            Select a segment
                                        </option>
                                        {SEGMENTS.map((segment) => (
                                            <option
                                                key={segment}
                                                value={segment}
                                            >
                                                {segment}
                                            </option>
                                        ))}
                                    </select>
                                    <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-brand-muted">
                                        <Icon name="chevron-down" size={16} />
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="customerNewsletter"
                                        name="newsletter"
                                        className="h-4 w-4 accent-brand"
                                    />
                                    <label
                                        htmlFor="customerNewsletter"
                                        className="text-sm text-brand"
                                    >
                                        Subscribed to newsletter
                                    </label>
                                </div>
                            </div>
                        </section>
                        {isEditing && <FavouriteProducts />}
                    </div>

                    {isEditing && (
                        <div className="col-span-12 grid content-start gap-6 min-[1200px]:col-span-8">
                            <CustomerKpis />
                            <SpendingChart />
                            <CustomerOrders />
                        </div>
                    )}
                </div>
            </form>
        </Modal>
    );
}
