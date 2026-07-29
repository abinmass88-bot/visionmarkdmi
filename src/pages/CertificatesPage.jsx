import React, { useState, useEffect } from 'react';
import MainLayout from '../components/layout/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import { SkeletonCard } from '../components/common/Skeleton';
import { mockApiService } from '../services/api';
import { Award, Download, Printer, Share2, CheckCircle2, ShieldCheck, QrCode } from 'lucide-react';

const CertificatesPage = () => {
  const [certs, setCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState(null);

  useEffect(() => {
    mockApiService.getCertificates().then(res => {
      setCerts(res);
      setLoading(false);
    });
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white">Verified Impact Certificates</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Cryptographically verified digital awards earned through participating in community initiatives.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certs.map((c) => (
              <Card key={c.id} hoverEffect className="p-6 space-y-6 border-l-4 border-l-indigo-600">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <Badge variant="purple">{c.verificationCode}</Badge>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-2">{c.title}</h3>
                    <p className="text-xs text-slate-500">{c.eventTitle}</p>
                  </div>
                  <Award className="w-8 h-8 text-indigo-600 dark:text-indigo-400 shrink-0" />
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-800">
                  <div>
                    <span className="text-slate-400 block">Issued To:</span>
                    <span className="font-bold text-slate-900 dark:text-white">{c.issuedTo}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Hours Logged:</span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">{c.hoursCompleted} Hours</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-slate-400">Issued: {c.issueDate}</span>
                  <Button variant="primary" size="sm" icon={Award} onClick={() => setSelectedCert(c)}>
                    View Official Certificate
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Printable Certificate Modal */}
      {selectedCert && (
        <Modal
          isOpen={!!selectedCert}
          onClose={() => setSelectedCert(null)}
          maxWidth="max-w-4xl"
          footer={
            <div className="flex items-center space-x-3">
              <Button variant="outline" icon={Printer} onClick={handlePrint}>Print / Save PDF</Button>
              <Button variant="primary" onClick={() => setSelectedCert(null)}>Close</Button>
            </div>
          }
        >
          {/* Printable Area */}
          <div className="printable-area p-8 sm:p-12 border-8 border-indigo-900 rounded-3xl bg-slate-50 text-slate-900 text-center space-y-6 relative overflow-hidden">
            <div className="absolute top-4 left-4 flex items-center space-x-2 text-indigo-900 font-black text-xs uppercase tracking-widest">
              <ShieldCheck className="w-5 h-5 text-indigo-600" />
              <span>Volunteer360 Verified Seal</span>
            </div>

            <div className="pt-6">
              <h2 className="text-xs font-extrabold uppercase tracking-widest text-indigo-600">Official Certificate of Achievement</h2>
              <p className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mt-2">{selectedCert.title}</p>
            </div>

            <p className="text-sm text-slate-500">This certificate is proudly awarded to</p>

            <h3 className="text-2xl sm:text-3xl font-black text-indigo-900 border-b-2 border-indigo-200 inline-block pb-2 px-8">
              {selectedCert.issuedTo}
            </h3>

            <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed">
              In recognition of extraordinary leadership, dedication, and completion of <span className="font-bold">{selectedCert.hoursCompleted} verified hours</span> for the community initiative <span className="font-bold italic">"{selectedCert.eventTitle}"</span>.
            </p>

            <div className="pt-8 flex items-center justify-between border-t border-slate-200 text-xs">
              <div className="text-left space-y-1">
                <p className="text-slate-400 uppercase text-[10px] font-bold">Issuer Organization</p>
                <p className="font-bold text-slate-800">{selectedCert.issuerName}</p>
                <p className="text-[10px] text-slate-500">Date: {selectedCert.issueDate}</p>
              </div>

              <div className="text-center space-y-1">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg mx-auto flex items-center justify-center text-indigo-800">
                  <QrCode className="w-8 h-8" />
                </div>
                <p className="font-mono text-[9px] text-slate-400">{selectedCert.verificationCode}</p>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </MainLayout>
  );
};

export default CertificatesPage;
