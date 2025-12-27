"use client";
import { useFormik } from 'formik';
import * as Yup from 'yup';

const EnquiryForm = ({ packageName = "Premium Trip" }) => {
  const validationSchema = Yup.object({
    fullName: Yup.string().required('Full name is required'),
    email: Yup.string().email('Invalid email address').required('Email is required'),
    phone: Yup.string().matches(/^[0-9]+$/, "Must be only digits").min(10).required('Phone number is required'),
    travelDate: Yup.date().required('Travel date is required').min(new Date(), "Date cannot be in the past"),
    travelers: Yup.number().min(1, 'At least 1 traveler').required('Required'),
    message: Yup.string().max(500, 'Must be 500 characters or less'),
   
  });

  const formik = useFormik({
    initialValues: {
      fullName: '',
      email: '',
      phone: '',
      travelDate: '',
      travelers: 1,
      message: '',
      packageName: packageName, 

    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      console.log('Form Data:', values);
      alert('Enquiry submitted successfully!');
    },
  });

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-xl border border-gray-100 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Enquire About Package</h2>
      
      <form onSubmit={formik.handleSubmit} className="space-y-4">
        
        {/* Package Name*/}
        <div>
          <label className="block text-sm font-medium text-gray-700">Selected Package</label>
          <input
            type="text"
            name="packageName"
            readOnly
            className="mt-1 block w-full bg-gray-100 border border-gray-300 rounded-md p-2 text-gray-600 cursor-not-allowed"
            value={formik.values.packageName}
          />
        </div>

        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Full Name</label>
          <input
            type="text"
            {...formik.getFieldProps('fullName')}
            className={`mt-1 block w-full border rounded-md p-2 outline-none transition-all ${
              formik.touched.fullName && formik.errors.fullName ? 'border-red-500' : 'border-gray-300 focus:border-blue-500'
            }`}
          />
          {formik.touched.fullName && formik.errors.fullName && (
            <p className="text-red-500 text-xs mt-1">{formik.errors.fullName}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input
              type="email"
              {...formik.getFieldProps('email')}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:border-blue-500 outline-none"
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.email}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
            <input
              type="text"
              {...formik.getFieldProps('phone')}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:border-blue-500 outline-none"
            />
            {formik.touched.phone && formik.errors.phone && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.phone}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Travel Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Travel Date</label>
            <input
              type="date"
              {...formik.getFieldProps('travelDate')}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:border-blue-500 outline-none"
            />
            {formik.touched.travelDate && formik.errors.travelDate && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.travelDate}</p>
            )}
          </div>

          {/* Number of Travelers */}
          <div>
            <label className="block text-sm font-medium text-gray-700">No. of Travelers</label>
            <input
              type="number"
              {...formik.getFieldProps('travelers')}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:border-blue-500 outline-none"
            />
            {formik.touched.travelers && formik.errors.travelers && (
              <p className="text-red-500 text-xs mt-1">{formik.errors.travelers}</p>
            )}
          </div>
        </div>

        {/* Custom Requirements */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Custom Requirements</label>
          <textarea
            rows={4}
            {...formik.getFieldProps('message')}
            placeholder="Any specific requests?"
            className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:border-blue-500 outline-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200"
        >
          Send Enquiry
        </button>
      </form>
    </div>
  );
};

export default EnquiryForm;